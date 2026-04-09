import React, {useState, useMemo, useRef, useEffect, useCallback} from 'react';
import {
  Image,
  TouchableOpacity,
  View,
  TextInput,
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ScrollView,
} from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import {images} from '../../Assets/Images';
import {styles} from './style';
import {widthPixel, heightPixel} from '../../Utils/helpers';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {goBack} from '../../Utils/navigation';
import Text from '../../Components/Text';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import chatSocket from '../../Services/socket';
import useAppSelector from '../../Hooks/useAppSelector';
import {useRoute} from '@react-navigation/native';
import {selectUser} from '../../Redux/Slice/AuthSlice';
import {useTranslation} from 'react-i18next';

interface WatchMessage {
  user_id: string;
  user_name: string;
  user_image?: string;
  message: string;
  timestamp: string;
}

interface RoomUser {
  user_id: string;
  user_name: string;
  user_image?: string;
}

const WatchTogether = () => {
  const { t } = useTranslation('common');
  const route = useRoute<any>();
  const {chatId, otherUserId, currentUserId} = route.params || {};
  const authToken = useAppSelector((state: any) => state.auth?.token);
  const user = useAppSelector(selectUser) as any;

  // UI States
  const [showWarning, setShowWarning] = useState(false);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [socketConnected, setSocketConnected] = useState(false);
  const [isHost, setIsHost] = useState(false); // Track if current user is the host
  const hasDeterminedHostRef = useRef(false); // Track if we've already determined host status

  // Video States
  const [videoId, setVideoId] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(false); // Loading state for video changes

  // Chat States
  const [messages, setMessages] = useState<WatchMessage[]>([]);
  const [messageText, setMessageText] = useState('');
  const [roomUsers, setRoomUsers] = useState<RoomUser[]>([]);

  // Refs
  const playerRef = useRef<any>(null);
  const currentTimeRef = useRef<number>(0);
  const videoIdRef = useRef<string | null>(null);
  const lastSentTimeRef = useRef<string>('');
  const isReceivingSyncRef = useRef(false);
  const timeUpdateIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<FlatList>(null);
  const playingRef = useRef(false); // Keep playing state in sync
  const playerReadyRef = useRef(false); // Track if YouTube player is ready
  const socketCleanupRef = useRef<(() => void) | null>(null);
  const processedEventsRef = useRef<Set<string>>(new Set()); // Track processed events to prevent duplicates

  // Keep refs in sync with state
  useEffect(() => {
    videoIdRef.current = videoId;
  }, [videoId]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  // Determine host status based on room users
  useEffect(() => {
    if (!hasDeterminedHostRef.current && socketConnected && roomUsers.length > 0) {
      // If we see other users in the room, we're a guest
      console.log('[WatchTogether] 🎭 You are a guest (other users detected in room)');
      setIsHost(false);
      hasDeterminedHostRef.current = true;
    }
  }, [roomUsers, socketConnected]);

  // Extract YouTube video ID from various URL formats
  const extractVideoId = (url: string): string | null => {
    if (!url || typeof url !== 'string') return null;

    const trimmedUrl = url.trim();

    const patterns = [
      /(?:youtube\.com\/watch\?.*v=|youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/,
      /^([a-zA-Z0-9_-]{11})$/,
    ];

    for (const pattern of patterns) {
      const match = trimmedUrl.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }

    return null;
  };

  // Helper function to format time from seconds to "M:SS" or "MM:SS"
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Helper function to parse time from "M:SS" or "MM:SS" to seconds
  const parseTime = (timeStr: string): number => {
    const parts = timeStr.split(':');
    if (parts.length !== 2) return 0;
    const mins = parseInt(parts[0], 10) || 0;
    const secs = parseInt(parts[1], 10) || 0;
    return mins * 60 + secs;
  };

  // Normalize backend payload values (booleans may arrive as "true"/"false" or 1/0).
  const normalizePlayState = (value: any): boolean | null => {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') {
      if (value === 1) return true;
      if (value === 0) return false;
      return null;
    }
    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase();
      if (normalized === 'true' || normalized === '1') return true;
      if (normalized === 'false' || normalized === '0') return false;
    }
    return null;
  };

  const normalizeTimeValue = (value: any): number | null => {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === 'string' && value.trim() !== '') {
      const numeric = Number(value);
      if (Number.isFinite(numeric)) return numeric;
    }
    return null;
  };

  const hasPlaybackSyncSignal = (payload: any): boolean => {
    return (
      payload?.is_playing !== undefined ||
      payload?.isPlaying !== undefined ||
      payload?.playing !== undefined ||
      payload?.current_time !== undefined ||
      payload?.currentTime !== undefined ||
      payload?.tm !== undefined
    );
  };

  const applyPlaybackToPlayer = (shouldPlay: boolean) => {
    const player = playerRef.current as any;
    if (!player || !playerReadyRef.current) return;

    try {
      if (shouldPlay) {
        if (typeof player.playVideo === 'function') {
          player.playVideo();
        } else if (typeof player.play === 'function') {
          player.play();
        }
      } else {
        if (typeof player.pauseVideo === 'function') {
          player.pauseVideo();
        } else if (typeof player.pause === 'function') {
          player.pause();
        }
      }
    } catch (err) {
      console.warn('[WatchTogether] Failed to apply imperative playback command:', err);
    }
  };

  // Initial loading timer (shorter so socket setup starts sooner)
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Check socket connection status periodically
  useEffect(() => {
    const checkConnection = () => {
      const connected = chatSocket.isSocketConnected();
      setSocketConnected(connected);
    };

    checkConnection();
    const interval = setInterval(checkConnection, 2000);

    return () => clearInterval(interval);
  }, []);

  // Socket integration for real-time video sync
  useEffect(() => {
    if (!chatId || initialLoading || !currentUserId) {
      if (!chatId) {
        console.warn('[WatchTogether] ⚠️ chatId is missing. Open Watch Together from the same chat on BOTH devices. Video will NOT sync.');
      }
      return;
    }

    let cancelled = false;
    console.log('[WatchTogether] 🔌 Setting up socket for watch together. chatId:', chatId, '→ room: wt-' + String(chatId));
    console.log('[WatchTogether] User:', user?.id, user?.full_name);

    chatSocket.connect(String(currentUserId), authToken);

    const setupSocket = () => {
      if (cancelled) return;
      if (!chatSocket.isSocketConnected()) {
        setTimeout(() => {
          if (!cancelled) setupSocket();
        }, 200);
        return;
      }
      if (cancelled) return;

      console.log('[WatchTogether] ✅ Socket connected, setting up watch together listeners');
      setSocketConnected(true);

      // Handle watch together events (define and register BEFORE join so we don't miss events)
      // Matches web's handleWatchTogetherEvent pattern exactly
      const handleWatchTogetherEvent = (data: any) => {
        console.log('[WatchTogether] 📩 Received watchTogetherEvent:', data);
        console.log('[WatchTogether] 📩 My user ID:', user?.id || currentUserId);
        console.log('[WatchTogether] 📩 Event user ID:', data.user_id);

        const isOwnEvent = data.user_id && String(data.user_id) === String(user?.id || currentUserId);

        // Match web: For messages, ignore own events (we add them locally)
        if (isOwnEvent && data.action === 'message') {
          console.log('[WatchTogether] ⚠️ Ignoring own message event');
          return;
        }

        // Match web: For video events, only ignore if it's our own AND we already have that video
        if (isOwnEvent && (data.action === 'sync' || data.action === 'change_video')) {
          if (data.video_id === videoIdRef.current) {
            console.log('[WatchTogether] ⚠️ Ignoring own video event - already have this video');
            return;
          }
        }

        // Handle different actions (matches web's switch statement)
        switch (data.action) {
          case 'sync':
            handleVideoSync(data);
            break;
          case 'change_video':
            handleVideoChange(data);
            break;
          case 'message':
            handleWatchMessage(data);
            break;
          case 'user_joined':
            handleUserJoined(data);
            break;
          case 'user_left':
            handleUserLeft(data);
            break;
          default:
            // Match web: Try to handle as video data if it has video_id
            console.log('[WatchTogether] Unknown action, trying to handle as video data:', data);
            if (data.video_id) {
              handleVideoChange(data);
            } else if (hasPlaybackSyncSignal(data)) {
              handleVideoSync(data);
            } else if (data.message) {
              handleWatchMessage(data);
            } else if (data.tm && !isOwnEvent) {
              handleLegacyTimeSync(data);
            }
        }
      };

      // Matches web's handleVideoSync - called after filtering at top level
      const handleVideoSync = (data: any) => {
        console.log('[WatchTogether] === VIDEO SYNC ===');
        console.log('[WatchTogether] Received video_id:', data.video_id);
        console.log('[WatchTogether] Current videoId:', videoIdRef.current);
        console.log('[WatchTogether] Player ready:', playerReadyRef.current);

        const incomingVideoId = data.video_id ?? data.videoId;
        const incomingTime =
          normalizeTimeValue(data.current_time) ??
          normalizeTimeValue(data.currentTime);
        const incomingPlaying =
          normalizePlayState(data.is_playing) ??
          normalizePlayState(data.isPlaying) ??
          normalizePlayState(data.playing);

        setIsSyncing(true);
        isReceivingSyncRef.current = true;

        // Match web: Always update videoId if different
        if (incomingVideoId && incomingVideoId !== videoIdRef.current) {
          console.log('[WatchTogether] 🎬 Updating video to:', incomingVideoId);
          setVideoId(incomingVideoId);
          videoIdRef.current = incomingVideoId;
          setYoutubeUrl(`https://www.youtube.com/watch?v=${incomingVideoId}`);
        }

        // Seek if time difference is significant (matches web: timeDiff > 2)
        if (playerRef.current && playerReadyRef.current && incomingTime !== null) {
          const currentPlayerTime = currentTimeRef.current;
          const timeDiff = Math.abs(currentPlayerTime - incomingTime);

          if (timeDiff > 2) {
            console.log('[WatchTogether] 🎯 Seeking to:', incomingTime);
            playerRef.current.seekTo(incomingTime, true);
            currentTimeRef.current = incomingTime;
            setCurrentTime(incomingTime);
          }
        }

        // Update play state (matches web)
        if (incomingPlaying === true) {
          console.log('[WatchTogether] ▶️ Playing video');
          setPlaying(true);
          playingRef.current = true;
          applyPlaybackToPlayer(true);
        } else if (incomingPlaying === false) {
          console.log('[WatchTogether] ⏸️ Pausing video');
          setPlaying(false);
          playingRef.current = false;
          applyPlaybackToPlayer(false);
        }

        setTimeout(() => {
          setIsSyncing(false);
          isReceivingSyncRef.current = false;
        }, 1000);
      };

      // Matches web's handleVideoChange exactly - called after filtering at top level
      const handleVideoChange = (data: any) => {
        console.log('[WatchTogether] === VIDEO CHANGE ===');
        console.log('[WatchTogether] Received video_id:', data.video_id);
        console.log('[WatchTogether] Current videoId:', videoIdRef.current);
        console.log('[WatchTogether] Player ready:', playerReadyRef.current);

        if (data.video_id) {
          // Match web: Always update the videoId when receiving change event
          console.log('[WatchTogether] 🎬 Setting videoId to:', data.video_id);
          setVideoId(data.video_id);
          videoIdRef.current = data.video_id;
          setYoutubeUrl(`https://www.youtube.com/watch?v=${data.video_id}`);

          // Match web: Set syncing state
          if (playerRef.current && playerReadyRef.current) {
            console.log('[WatchTogether] 🎬 Loading video via change:', data.video_id);
            setIsSyncing(true);
            setTimeout(() => setIsSyncing(false), 1000);
          } else {
            console.log('[WatchTogether] Player not ready, video will load when ready');
          }
        }
      };

      const handleLegacyTimeSync = (data: any) => {
        console.log('[WatchTogether] 📺 Legacy time sync:', data.tm);

        if (data.tm === lastSentTimeRef.current) {
          console.log('[WatchTogether] ⚠️ Ignoring our own time sync');
          return;
        }

        isReceivingSyncRef.current = true;

        const targetTime = parseTime(data.tm);
        if (playerRef.current && targetTime > 0) {
          console.log('[WatchTogether] 🎯 Seeking to time:', targetTime, 'seconds');
          playerRef.current.seekTo(targetTime, true);
          currentTimeRef.current = targetTime;
          setCurrentTime(targetTime);
        }

        setTimeout(() => {
          isReceivingSyncRef.current = false;
        }, 500);
      };

      /** When a peer shares a YouTube link in watch chat, load the same video locally (no server yt-dlp). */
      const applyVideoFromLinkText = (text: string) => {
        const id = extractVideoId(text);
        if (!id || id.length !== 11) {
          return;
        }
        if (id === videoIdRef.current) {
          console.log(
            '[WatchTogether] Link in message matches current video; skipping player update',
          );
          return;
        }
        console.log('[WatchTogether] 🎬 Auto-loading video from shared link:', id);
        setIsSyncing(true);
        isReceivingSyncRef.current = true;
        setVideoId(id);
        videoIdRef.current = id;
        setYoutubeUrl(`https://www.youtube.com/watch?v=${id}`);
        setIsVideoLoading(true);
        setTimeout(() => {
          setIsSyncing(false);
          isReceivingSyncRef.current = false;
        }, 1000);
      };

      // Matches web's handleWatchMessage - called after filtering at top level
      const handleWatchMessage = (data: any) => {
        console.log('[WatchTogether] 💬 Message received:', data);

        // Match web: support message or text
        const msg = data.message ?? data.text;
        if (!msg) return;

        // Create unique key for deduplication
        const eventKey = `msg-${data.user_id || data.userId}-${msg}-${data.timestamp || ''}`;
        if (processedEventsRef.current.has(eventKey)) {
          console.log('[WatchTogether] ⚠️ Duplicate message ignored:', eventKey);
          return;
        }
        processedEventsRef.current.add(eventKey);
        
        // Cleanup old keys after 10 seconds to prevent memory leak
        setTimeout(() => {
          processedEventsRef.current.delete(eventKey);
        }, 10000);

        // Match web: push same shape (user_id, user_name, user_image, message, timestamp)
        setMessages(prev => [
          ...prev,
          {
            user_id: data.user_id ?? data.userId,
            user_name: data.user_name ?? data.userName ?? 'User',
            user_image: data.user_image ?? data.userImage,
            message: msg,
            timestamp: data.timestamp || new Date().toISOString(),
          },
        ]);

        // If the message contains a YouTube URL/ID, load it (peer shared link; complements change_video)
        applyVideoFromLinkText(String(msg));
      };

      const handleUserJoined = (data: any) => {
        console.log('[WatchTogether] 👋 User joined:', data);
        setRoomUsers(prev => {
          const newUsers = !prev.find(u => u.user_id === data.user_id)
            ? [
                ...prev,
                {
                  user_id: data.user_id,
                  user_name: data.user_name || 'User',
                  user_image: data.user_image,
                },
              ]
            : prev;

          // Determine host status based on who joined first
          if (!hasDeterminedHostRef.current) {
            const currentUserId = String(user?.id || route.params?.currentUserId);
            const isOwnJoin = String(data.user_id) === currentUserId;

            // If this is our own join and we're the only user, become host
            if (isOwnJoin && newUsers.length === 1) {
              console.log('[WatchTogether] 🎭 You are the host (first user in room)');
              setIsHost(true);
              hasDeterminedHostRef.current = true;
            }
            // If someone else joined before us, we're a guest
            else if (!isOwnJoin) {
              console.log('[WatchTogether] 🎭 You are a guest (other users present)');
              setIsHost(false);
              hasDeterminedHostRef.current = true;
            }
          }

          return newUsers;
        });
      };

      const handleUserLeft = (data: any) => {
        console.log('[WatchTogether] 👋 User left:', data);
        setRoomUsers(prev => prev.filter(u => u.user_id !== data.user_id));
      };

      // Handle room-specific events (wt-{chatId}) - matches web's handleRoomEvent
      // Web comment: "For room events, always try to process video data"
      const handleRoomEvent = (data: any) => {
        console.log(`[WatchTogether] 📩 Received event on wt-${chatId}:`, data);

        const isOwnEvent = data.user_id && String(data.user_id) === String(user?.id || currentUserId);

        // Match web: Only filter messages for own events in room handler
        if (isOwnEvent && data.action === 'message') {
          console.log('[WatchTogether] Ignoring own message event from room');
          return;
        }

        // Handle by action (matches web's handleRoomEvent switch)
        switch (data.action) {
          case 'sync':
            handleVideoSync(data);
            break;
          case 'change_video':
            handleVideoChange(data);
            break;
          case 'message':
            handleWatchMessage(data);
            break;
          case 'user_joined':
            handleUserJoined(data);
            break;
          case 'user_left':
            handleUserLeft(data);
            break;
          default:
            // Match web: Handle if data is sent directly without action field
            console.log('[WatchTogether] No action field, checking for video/message data');
            if (data.video_id) {
              console.log('[WatchTogether] Found video_id, treating as video change');
              handleVideoChange(data);
            } else if (hasPlaybackSyncSignal(data)) {
              console.log('[WatchTogether] Found playback sync signal, treating as video sync');
              handleVideoSync(data);
            } else if (data.message) {
              console.log('[WatchTogether] Found message, treating as chat message');
              handleWatchMessage(data);
            }
        }
      };

      // Register listeners BEFORE join so we don't miss first broadcast (e.g. user_joined, current video)
      // Listen to watchTogetherEvent (web: socket.onWatchTogetherEvent)
      const cleanupGlobalSocket = chatSocket.onGlobalWatchTogetherEvent(
        (data: any) => {
          if (String(data.chat_id || data.chatId) === String(chatId)) {
            handleWatchTogetherEvent(data);
          }
        }
      );

      // Listen to wt-{chatId} (web: socket.onWatchRoom)
      const cleanupSocket = chatSocket.onWatchRoom(
        String(chatId),
        handleRoomEvent
      );

      // Fallback: chatId room (in case backend broadcasts there)
      const cleanupFallback = chatSocket.onWatchRoomFallback(
        String(chatId),
        handleRoomEvent
      );

      // Listen for specific event types for maximum compatibility
      const cleanupVideoChange = chatSocket.onWatchVideoChangeEvent(
        String(chatId),
        handleRoomEvent
      );
      const cleanupWatchMsg = chatSocket.onWatchMessageEvent(
        String(chatId),
        handleRoomEvent
      );

      const cleanupSync = chatSocket.onWatchSyncEvent(
        String(chatId),
        handleRoomEvent
      );

      // Also listen to regular chat messages - backend might send watch events as regular messages
      const cleanupChatMessages = chatSocket.onMessageReceived(
        String(chatId),
        (data: any) => {
          console.log('[WatchTogether] 📩 Regular chat message received:', data);
          // Check if this is a watch event
          if (data.is_watch_event || data.action || data.video_id) {
            console.log('[WatchTogether] 📩 Treating as watch event');
            handleRoomEvent(data);
          } else if (data.text && typeof data.text === 'string') {
            // Try to parse JSON in text field
            try {
              const parsed = JSON.parse(data.text);
              if (parsed.type === 'watch_video' && parsed.video_id) {
                console.log('[WatchTogether] 📩 Found watch video in message text:', parsed);
                handleRoomEvent({ ...data, action: 'change_video', video_id: parsed.video_id });
              }
            } catch (e) {
              // Plain text: treat as watch chat if it contains a loadable YouTube link
              const plain = data.text.trim();
              if (extractVideoId(plain)) {
                const uid = data.user_id ?? data.userId;
                const isOwn =
                  uid != null &&
                  String(uid) === String(user?.id || currentUserId);
                if (!isOwn) {
                  handleRoomEvent({
                    ...data,
                    action: 'message',
                    message: plain,
                    text: plain,
                    user_id: uid,
                    user_name: data.user_name ?? data.userName,
                    user_image: data.user_image ?? data.userImage,
                    timestamp: data.timestamp || new Date().toISOString(),
                  });
                }
              }
            }
          }
        }
      );

      // Join after listeners
      chatSocket.joinWatchRoom(
        String(chatId),
        String(user?.id || currentUserId),
        user?.full_name || user?.username || 'User',
        user?.image
      );
      console.log('[WatchTogether] 📺 Joined room wt-' + String(chatId) + '. The other device must show the SAME "wt-' + String(chatId) + '" to sync video.');

      // Host is set only from handleUserJoined or the roomUsers effect when we actually
      // receive user_joined. We do NOT assume "no roomUsers = I'm the only one" because
      // roomUsers stays empty if the backend never broadcasts user_joined to us.

      // Start sending time updates periodically (every 3 seconds)
      timeUpdateIntervalRef.current = setInterval(() => {
        if (
          !isReceivingSyncRef.current &&
          !isSyncing &&
          playerRef.current &&
          videoIdRef.current &&
          currentTimeRef.current > 0 &&
          playing
        ) {
          const timeStr = formatTime(currentTimeRef.current);
          if (timeStr !== lastSentTimeRef.current) {
            console.log('[WatchTogether] 📤 Sending time sync:', timeStr);
            chatSocket.syncVideoState(String(chatId), {
              is_playing: playing,
              current_time: currentTimeRef.current,
              video_id: videoIdRef.current,
              user_id: String(user?.id || currentUserId),
            });
            lastSentTimeRef.current = timeStr;
          }
        }
      }, 3000);

      const cleanup = () => {
        cleanupSocket();
        cleanupGlobalSocket();
        cleanupFallback();
        cleanupVideoChange();
        cleanupWatchMsg();
        cleanupSync();
        cleanupChatMessages();
        if (timeUpdateIntervalRef.current) {
          clearInterval(timeUpdateIntervalRef.current);
          timeUpdateIntervalRef.current = null;
        }
        hasDeterminedHostRef.current = false;
      };
      socketCleanupRef.current = cleanup;
      return cleanup;
    };

    const setupTimeout = setTimeout(setupSocket, 300);

    // Cleanup function
    return () => {
      cancelled = true;
      clearTimeout(setupTimeout);
      if (socketCleanupRef.current) {
        socketCleanupRef.current();
        socketCleanupRef.current = null;
      }
      if (timeUpdateIntervalRef.current) {
        clearInterval(timeUpdateIntervalRef.current);
        timeUpdateIntervalRef.current = null;
      }
      // Leave the watch room
      chatSocket.leaveWatchRoom(
        String(chatId),
        String(user?.id || currentUserId),
        user?.full_name || user?.username
      );
    };
  }, [chatId, currentUserId, authToken, initialLoading, user]);

  // Handle URL change
  const handleUrlChange = (text: string) => {
    setYoutubeUrl(text);
  };

  // Load video from URL - matches web's handleLoadVideo; also shares link in watch chat for the peer
  const handleLoadVideo = useCallback(() => {
    const urlText = youtubeUrl.trim();
    const extractedId = extractVideoId(urlText);

    if (!extractedId || extractedId.length !== 11) {
      console.warn('[WatchTogether] Invalid YouTube URL. Please enter a valid YouTube link or video ID.');
      return;
    }

    console.log('[WatchTogether] 🎬 Loading video:', extractedId);
    setVideoId(extractedId);
    videoIdRef.current = extractedId;

    // Broadcast video change to other users (matches web: broadcast first, then load)
    if (chatId) {
      console.log('[WatchTogether] 📤 Broadcasting video change:', extractedId);
      setIsSyncing(true);
      chatSocket.changeVideo(
        String(chatId),
        extractedId,
        String(user?.id || currentUserId)
      );
      setTimeout(() => setIsSyncing(false), 1000);

      const userId = String(user?.id || currentUserId);
      const userName = user?.full_name || user?.username || 'User';
      const userImage = user?.image;
      const ts = new Date().toISOString();

      // Send the pasted link as a watch message so the other device sees it and can parse/load it
      chatSocket.sendWatchMessage(
        String(chatId),
        urlText,
        userId,
        userName,
        userImage,
      );

      setMessages(prev => [
        ...prev,
        {
          user_id: userId,
          user_name: userName,
          user_image: userImage,
          message: urlText,
          timestamp: ts,
        },
      ]);
    }

    Keyboard.dismiss();
  }, [youtubeUrl, chatId, user, currentUserId]);

  // Computed video ID from URL (for display purposes)
  const displayVideoId = useMemo(
    () => videoId || extractVideoId(youtubeUrl),
    [videoId, youtubeUrl]
  );

  // IFrame state updates only — play/pause sync goes through custom buttons + handleVideoSync (native controls hidden).
  const onStateChange = useCallback(
    (state: string) => {
      console.log('[WatchTogether] Player state changed:', state);

      if (state === 'playing' || state === 'paused') {
        setIsLoading(false);
        setIsVideoLoading(false);
      }

      if (state === 'ended') {
        setPlaying(false);
        playingRef.current = false;
        if (
          !isReceivingSyncRef.current &&
          chatId &&
          videoIdRef.current
        ) {
          console.log('[WatchTogether] 📤 Syncing ENDED (pause) to peer');
          chatSocket.syncVideoState(String(chatId), {
            is_playing: false,
            current_time: currentTimeRef.current,
            video_id: videoIdRef.current!,
            user_id: String(user?.id || currentUserId),
          });
        }
      }
    },
    [chatId, user, currentUserId],
  );

  // Track video progress
  const onProgress = useCallback((data: {currentTime: number; duration: number}) => {
    if (data && data.currentTime) {
      currentTimeRef.current = data.currentTime;
      setCurrentTime(data.currentTime);
    }
  }, []);

  // Custom controls only (YouTube chrome hidden) — every tap sends sync immediately to the other device.
  const handlePlayPause = useCallback(() => {
    if (!displayVideoId || isLoading || isVideoLoading || !playerReadyRef.current) {
      return;
    }

    const newPlayingState = !playingRef.current;
    console.log('[WatchTogether] 🎮 Play/Pause:', newPlayingState);

    setPlaying(newPlayingState);
    playingRef.current = newPlayingState;
    applyPlaybackToPlayer(newPlayingState);

    if (chatId && videoIdRef.current) {
      chatSocket.syncVideoState(String(chatId), {
        is_playing: newPlayingState,
        current_time: currentTimeRef.current,
        video_id: videoIdRef.current,
        user_id: String(user?.id || currentUserId),
      });
    }
  }, [
    displayVideoId,
    isLoading,
    isVideoLoading,
    chatId,
    user,
    currentUserId,
  ]);

  // Handle sending message
  const handleSendMessage = useCallback(() => {
    if (!messageText.trim() || !chatId) return;

    const userId = String(user?.id || currentUserId);
    const userName = user?.full_name || user?.username || 'User';
    const userImage = user?.image;

    // Send message via socket
    chatSocket.sendWatchMessage(
      String(chatId),
      messageText.trim(),
      userId,
      userName,
      userImage
    );

    // Add message to local state immediately
    setMessages(prev => [
      ...prev,
      {
        user_id: userId,
        user_name: userName,
        user_image: userImage,
        message: messageText.trim(),
        timestamp: new Date().toISOString(),
      },
    ]);

    setMessageText('');
    Keyboard.dismiss();
  }, [messageText, chatId, user, currentUserId]);

  // Handle leave
  const handleLeave = () => {
    setShowWarning(false);
    chatSocket.leaveWatchRoom(
      String(chatId),
      String(user?.id || currentUserId),
      user?.full_name || user?.username
    );
    goBack();
  };

  // Render message item
  const renderMessage = ({item, index}: {item: WatchMessage; index: number}) => {
    const isOwnMessage = String(item.user_id) === String(user?.id || currentUserId);
    const messageTime = new Date(item.timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <View
        style={[
          styles.messageItem,
          isOwnMessage && styles.ownMessageItem,
        ]}>
        {!isOwnMessage && (
          <View style={styles.messageAvatar}>
            {item.user_image ? (
              <Image
                source={{uri: item.user_image}}
                style={styles.avatarImage}
              />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text size={12} weight="bold" style={styles.avatarText}>
                  {(item.user_name || 'U').charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </View>
        )}
        <View
          style={[
            styles.messageContent,
            isOwnMessage && styles.ownMessageContent,
          ]}>
          <View style={styles.messageHeader}>
            <Text
              size={12}
              weight="semibold"
              style={[
                styles.messageName,
                isOwnMessage && styles.ownMessageName,
              ]}>
              {isOwnMessage ? t('watchTogether.you') : item.user_name}
            </Text>
            <Text size={10} style={styles.messageTime}>
              {messageTime}
            </Text>
          </View>
          <Text size={14} style={styles.messageText}>
            {item.message}
          </Text>
        </View>
      </View>
    );
  };

  if (initialLoading) {
    return (
      <AppWrapper scroll={false} contentContainerStyle={styles.appWrapperContent}>
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#ff6b00" />
        </View>
      </AppWrapper>
    );
  }

  return (
    <AppWrapper scroll={false} contentContainerStyle={styles.appWrapperContent}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        enabled={true}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.headerWrapper}>
            <Header
              heading={t('watchTogether.heading')}
              headingSize={20}
              weight="bold"
              family="PlusJakartaSans"
              backIcon={true}
              goBack={() => setShowWarning(true)}
            />
          </View>

          {/* Room Info */}
          <View style={styles.roomInfoContainer}>
            <View style={styles.roomBadge}>
              <Text size={12} weight="semibold" style={styles.roomBadgeText}>
                {chatId ? t('watchTogether.roomWithId', { chatId }) : t('watchTogether.roomEmpty')}
              </Text>
            </View>
            <View
              style={[
                styles.connectionStatus,
                socketConnected
                  ? styles.connectionConnected
                  : styles.connectionDisconnected,
              ]}>
              <View
                style={[
                  styles.connectionDot,
                  socketConnected ? styles.dotConnected : styles.dotDisconnected,
                ]}
              />
              <Text size={11} weight="medium" style={styles.connectionText}>
                {socketConnected ? t('watchTogether.connected') : t('watchTogether.disconnected')}
              </Text>
            </View>
            {roomUsers.length > 0 && (
              <Text size={12} style={styles.usersCount}>
                {t('watchTogether.usersInRoom', { count: roomUsers.length })}
              </Text>
            )}
          </View>

          {/* YouTube Link Input - Both users can load (match web: no host-only restriction) */}
          <View style={styles.urlInputContainer}>
            <TextInput
              placeholder={t('watchTogether.placeholderUrl')}
              style={styles.urlInput}
              placeholderTextColor="#888"
              value={youtubeUrl}
              onChangeText={handleUrlChange}
              onSubmitEditing={handleLoadVideo}
              autoCapitalize="none"
              autoCorrect={false}
              editable={true}
              returnKeyType="go"
            />
            <TouchableOpacity
              style={[
                styles.loadButton,
                !youtubeUrl.trim() && styles.loadButtonDisabled,
              ]}
              onPress={handleLoadVideo}
              disabled={!youtubeUrl.trim()}>
              <Text size={14} weight="semibold" style={styles.loadButtonText}>
                {t('watchTogether.load')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Video Player Container */}
          <View style={styles.videoWrapper}>
            <View style={styles.videoContainer}>
              {displayVideoId ? (
                <>
                  {(isLoading || isVideoLoading) && (
                    <View style={styles.loadingContainer}>
                      <ActivityIndicator size="large" color="#ff6b00" />
                      <Text size={14} weight="medium" style={styles.loadingText}>
                        {isVideoLoading ? t('watchTogether.loadingVideo') : t('watchTogether.preparing')}
                      </Text>
                    </View>
                  )}
                  <YoutubePlayer
                    ref={playerRef}
                    height={heightPixel(195)}
                    width={widthPixel(340)}
                    videoId={displayVideoId}
                    play={playing}
                    onChangeState={onStateChange}
                    onProgress={onProgress}
                    initialPlayerParams={{
                      preventFullScreen: false,
                      controls: 0,
                      modestbranding: true,
                      rel: 0,
                    }}
                    onReady={() => {
                      console.log('[WatchTogether] Player ready');
                      setIsLoading(false);
                      setIsVideoLoading(false);
                      playerReadyRef.current = true;
                      // Re-apply latest known playback state in case sync arrived before ready.
                      applyPlaybackToPlayer(playingRef.current);
                    }}
                    onError={(error: string) => {
                      console.warn('[WatchTogether] YouTube player error:', error);
                      setIsLoading(false);
                      setIsVideoLoading(false);
                    }}
                    webViewStyle={styles.youtubePlayer}
                    webViewProps={{
                      allowsInlineMediaPlayback: true,
                      mediaPlaybackRequiresUserAction: false,
                    }}
                  />
                </>
              ) : (
                <View style={styles.emptyContainer}>
                  <Text
                    size={14}
                    weight="medium"
                    family="PlusJakartaSans"
                    style={styles.emptyText}>
                    {t('watchTogether.emptyVideoHint')}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {displayVideoId && (
            <View style={styles.videoControls}>
              <TouchableOpacity
                style={[
                  styles.playPauseButton,
                  (isLoading || isVideoLoading) && styles.playPauseButtonDisabled,
                ]}
                onPress={handlePlayPause}
                disabled={isLoading || isVideoLoading}
                accessibilityRole="button"
                accessibilityLabel={
                  playing
                    ? t('watchTogether.pause')
                    : t('watchTogether.play')
                }>
                <Text size={14} weight="semibold" style={styles.playPauseText}>
                  {playing
                    ? t('watchTogether.pause')
                    : t('watchTogether.play')}
                </Text>
              </TouchableOpacity>
              <Text size={12} style={styles.currentTimeText}>
                {formatTime(currentTime)}
              </Text>
            </View>
          )}

          {/* Chat Section */}
          <View style={styles.chatSection}>
            <Text size={16} weight="semibold" style={styles.chatHeader}>
              {t('watchTogether.chat')}
            </Text>
            <FlatList
              ref={messagesEndRef}
              data={messages}
              keyExtractor={(item, index) => `${item.user_id}-${item.timestamp}-${index}`}
              renderItem={renderMessage}
              style={styles.messagesList}
              contentContainerStyle={styles.messagesContent}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
              nestedScrollEnabled={true}
              removeClippedSubviews={false}
              onContentSizeChange={() => {
                messagesEndRef.current?.scrollToEnd({animated: true});
              }}
              ListEmptyComponent={
                <View style={styles.noMessages}>
                  <Text size={14} style={styles.noMessagesText}>
                    {t('watchTogether.noMessages')}
                  </Text>
                </View>
              }
            />
          </View>
        </ScrollView>

        {/* Chat Footer */}
        <View style={styles.footer}>
          <TextInput
            placeholder={t('watchTogether.placeholderMessage')}
            style={styles.input}
            placeholderTextColor="#888"
            value={messageText}
            onChangeText={setMessageText}
            onSubmitEditing={handleSendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              !messageText.trim() && styles.sendButtonDisabled,
            ]}
            onPress={handleSendMessage}
            disabled={!messageText.trim()}>
            <Image source={images.icons.send} style={styles.icons} />
          </TouchableOpacity>
        </View>

        <DialogBox
          visible={showWarning}
          onClose={() => setShowWarning(false)}
          status="warning"
          heading={t('watchTogether.leaveHeading')}
          subheading={t('watchTogether.leaveSubheading')}
          button={[
            {
              text: t('watchTogether.yes'),
              onPress: handleLeave,
            },
            {
              text: t('watchTogether.no'),
              isLoading: false,
              onPress: () => {
                setShowWarning(false);
              },
            },
          ]}
        />
      </KeyboardAvoidingView>
    </AppWrapper>
  );
};

export default WatchTogether;
