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
  const syncTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<FlatList>(null);
  const isManualControlRef = useRef(false); // Track when we're manually controlling playback
  const playingRef = useRef(false); // Keep playing state in sync

  // Keep refs in sync with state
  useEffect(() => {
    videoIdRef.current = videoId;
  }, [videoId]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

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

  // Initial loading timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 2000);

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
    if (!chatId || initialLoading || !currentUserId) return;

    console.log('[WatchTogether] 🔌 Setting up socket for watch together:', chatId);
    console.log('[WatchTogether] User:', user?.id, user?.full_name);
    
    chatSocket.connect(String(currentUserId), authToken);

    const setupSocket = () => {
      if (!chatSocket.isSocketConnected()) {
        setTimeout(setupSocket, 200);
        return;
      }

      console.log('[WatchTogether] ✅ Socket connected, setting up watch together listeners');
      setSocketConnected(true);

      // Join watch room
      chatSocket.joinWatchRoom(
        String(chatId),
        String(user?.id || currentUserId),
        user?.full_name || user?.username || 'User',
        user?.image
      );

      // Handle watch together events
      const handleWatchTogetherEvent = (data: any) => {
        console.log('[WatchTogether] 📩 Received event:', data);

        const isOwnEvent = data.user_id && String(data.user_id) === String(user?.id || currentUserId);

        // Handle different actions
        switch (data.action) {
          case 'sync':
            handleVideoSync(data, isOwnEvent);
            break;
          case 'change_video':
            handleVideoChange(data, isOwnEvent);
            break;
          case 'message':
            handleWatchMessage(data, isOwnEvent);
            break;
          case 'user_joined':
            handleUserJoined(data);
            break;
          case 'user_left':
            handleUserLeft(data);
            break;
          default:
            // Handle legacy format (just tm field for time sync)
            if (data.tm && !isOwnEvent) {
              handleLegacyTimeSync(data);
            } else if (data.video_id) {
              handleVideoChange(data, isOwnEvent);
            } else if (data.is_playing !== undefined) {
              handleVideoSync(data, isOwnEvent);
            } else if (data.message) {
              handleWatchMessage(data, isOwnEvent);
            }
        }
      };

      const handleVideoSync = (data: any, isOwnEvent: boolean) => {
        console.log('[WatchTogether] 🎬 Video sync:', data);

        if (isOwnEvent && data.video_id === videoIdRef.current) {
          console.log('[WatchTogether] ⚠️ Ignoring own video sync event');
          return;
        }

        setIsSyncing(true);
        isReceivingSyncRef.current = true;

        // Update video if different
        if (data.video_id && data.video_id !== videoIdRef.current) {
          console.log('[WatchTogether] 🎬 Updating video to:', data.video_id);
          // Show loading for guest when receiving new video
          setIsVideoLoading(true);
          setIsLoading(true);
          setVideoId(data.video_id);
          videoIdRef.current = data.video_id;
          setYoutubeUrl(`https://www.youtube.com/watch?v=${data.video_id}`);
        }

        // Seek if time difference is significant
        if (playerRef.current && data.current_time !== undefined) {
          const currentPlayerTime = currentTimeRef.current;
          const timeDiff = Math.abs(currentPlayerTime - data.current_time);

          if (timeDiff > 2) {
            console.log('[WatchTogether] 🎯 Seeking to:', data.current_time);
            playerRef.current.seekTo(data.current_time, true);
            currentTimeRef.current = data.current_time;
            setCurrentTime(data.current_time);
          }
        }

        // Update play state
        if (data.is_playing !== undefined) {
          setPlaying(data.is_playing);
        }

        setTimeout(() => {
          setIsSyncing(false);
          isReceivingSyncRef.current = false;
        }, 1000);
      };

      const handleVideoChange = (data: any, isOwnEvent: boolean) => {
        console.log('[WatchTogether] 🎬 Video change:', data);

        if (isOwnEvent && data.video_id === videoIdRef.current) {
          console.log('[WatchTogether] ⚠️ Ignoring own video change');
          return;
        }

        if (data.video_id) {
          console.log('[WatchTogether] 🎬 Changing video to:', data.video_id);
          // Show loading for guest when receiving video from host
          if (!isOwnEvent) {
            setIsVideoLoading(true);
            setIsLoading(true);
          }
          setVideoId(data.video_id);
          videoIdRef.current = data.video_id;
          setYoutubeUrl(`https://www.youtube.com/watch?v=${data.video_id}`);
          setIsSyncing(true);
          setTimeout(() => setIsSyncing(false), 1000);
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

      const handleWatchMessage = (data: any, isOwnEvent: boolean) => {
        console.log('[WatchTogether] 💬 Message:', data);

        // Don't add our own messages (we add them locally)
        if (isOwnEvent) {
          console.log('[WatchTogether] ⚠️ Ignoring own message');
          return;
        }

        setMessages(prev => [
          ...prev,
          {
            user_id: data.user_id,
            user_name: data.user_name || 'User',
            user_image: data.user_image,
            message: data.message,
            timestamp: data.timestamp || new Date().toISOString(),
          },
        ]);
      };

      const handleUserJoined = (data: any) => {
        console.log('[WatchTogether] 👋 User joined:', data);
        setRoomUsers(prev => {
          if (!prev.find(u => u.user_id === data.user_id)) {
            return [
              ...prev,
              {
                user_id: data.user_id,
                user_name: data.user_name || 'User',
                user_image: data.user_image,
              },
            ];
          }
          return prev;
        });
      };

      const handleUserLeft = (data: any) => {
        console.log('[WatchTogether] 👋 User left:', data);
        setRoomUsers(prev => prev.filter(u => u.user_id !== data.user_id));
      };

      // Set up listener for watch together events
      const cleanupSocket = chatSocket.onWatchTogetherEvent(
        String(chatId),
        handleWatchTogetherEvent
      );

      // Also listen for global watch together events
      const cleanupGlobalSocket = chatSocket.onGlobalWatchTogetherEvent(
        (data: any) => {
          // Only process if it's for our chat
          if (String(data.chat_id) === String(chatId)) {
            handleWatchTogetherEvent(data);
          }
        }
      );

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

      return () => {
        cleanupSocket();
        cleanupGlobalSocket();
        if (timeUpdateIntervalRef.current) {
          clearInterval(timeUpdateIntervalRef.current);
          timeUpdateIntervalRef.current = null;
        }
      };
    };

    let cleanupFn: (() => void) | undefined;
    const setupTimeout = setTimeout(() => {
      cleanupFn = setupSocket();
    }, 500);

    // Cleanup function
    return () => {
      clearTimeout(setupTimeout);
      if (cleanupFn) {
        cleanupFn();
      }
      if (timeUpdateIntervalRef.current) {
        clearInterval(timeUpdateIntervalRef.current);
        timeUpdateIntervalRef.current = null;
      }
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
        syncTimeoutRef.current = null;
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

  // Load video from URL
  const handleLoadVideo = useCallback(() => {
    const extractedId = extractVideoId(youtubeUrl);

    if (!extractedId || extractedId.length !== 11) {
      console.warn('[WatchTogether] Invalid YouTube URL');
      return;
    }

    console.log('[WatchTogether] 🎬 Loading video:', extractedId);
    setVideoId(extractedId);
    videoIdRef.current = extractedId;
    setIsLoading(true);
    setPlaying(false);
    currentTimeRef.current = 0;
    setCurrentTime(0);
    lastSentTimeRef.current = '';

    // Broadcast video change to other users
    if (chatId) {
      setIsSyncing(true);
      chatSocket.changeVideo(
        String(chatId),
        extractedId,
        String(user?.id || currentUserId)
      );
      setTimeout(() => setIsSyncing(false), 1000);
    }

    Keyboard.dismiss();
  }, [youtubeUrl, chatId, user, currentUserId]);

  // Computed video ID from URL (for display purposes)
  const displayVideoId = useMemo(
    () => videoId || extractVideoId(youtubeUrl),
    [videoId, youtubeUrl]
  );

  // Handle player state change
  const onStateChange = useCallback(
    (state: string) => {
      console.log('[WatchTogether] Player state changed:', state);
      console.log('[WatchTogether] isManualControl:', isManualControlRef.current);

      // Always clear loading state
      if (state === 'playing' || state === 'paused') {
        setIsLoading(false);
        setIsVideoLoading(false);
      }

      // If we're manually controlling, don't let player state override our control
      // But still update our state to match what the player is doing
      if (state === 'playing') {
        if (!isManualControlRef.current) {
          setPlaying(true);
          playingRef.current = true;
        }

        // Sync play state if not receiving sync and not manual control
        if (!isReceivingSyncRef.current && !isSyncing && !isManualControlRef.current && chatId && videoIdRef.current) {
          if (syncTimeoutRef.current) {
            clearTimeout(syncTimeoutRef.current);
          }
          syncTimeoutRef.current = setTimeout(() => {
            chatSocket.syncVideoState(String(chatId), {
              is_playing: true,
              current_time: currentTimeRef.current,
              video_id: videoIdRef.current!,
              user_id: String(user?.id || currentUserId),
            });
          }, 500);
        }
      } else if (state === 'paused') {
        if (!isManualControlRef.current) {
          setPlaying(false);
          playingRef.current = false;
        }

        // Sync pause state if not receiving sync and not manual control
        if (!isReceivingSyncRef.current && !isSyncing && !isManualControlRef.current && chatId && videoIdRef.current) {
          if (syncTimeoutRef.current) {
            clearTimeout(syncTimeoutRef.current);
          }
          syncTimeoutRef.current = setTimeout(() => {
            chatSocket.syncVideoState(String(chatId), {
              is_playing: false,
              current_time: currentTimeRef.current,
              video_id: videoIdRef.current!,
              user_id: String(user?.id || currentUserId),
            });
          }, 500);
        }
      } else if (state === 'ended') {
        setPlaying(false);
        playingRef.current = false;
      }
    },
    [chatId, user, currentUserId, isSyncing]
  );

  // Track video progress
  const onProgress = useCallback((data: {currentTime: number; duration: number}) => {
    if (data && data.currentTime) {
      currentTimeRef.current = data.currentTime;
      setCurrentTime(data.currentTime);
    }
  }, []);

  // Handle play/pause button press
  const handlePlayPause = useCallback(async () => {
    if (!displayVideoId || isLoading || isVideoLoading) return;

    const newPlayingState = !playingRef.current;
    console.log('[WatchTogether] 🎮 Play/Pause button pressed');
    console.log('[WatchTogether] 🎮 Current playing state:', playingRef.current);
    console.log('[WatchTogether] 🎮 New playing state:', newPlayingState);
    
    // Set flag to indicate manual control - prevents onChangeState from interfering
    isManualControlRef.current = true;
    
    // Update the playing state - this controls the player via the play prop
    setPlaying(newPlayingState);
    playingRef.current = newPlayingState;

    // Clear the manual control flag after a delay
    setTimeout(() => {
      isManualControlRef.current = false;
    }, 1000);

    // Sync the play/pause state to other users
    if (chatId && videoIdRef.current) {
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }
      syncTimeoutRef.current = setTimeout(() => {
        chatSocket.syncVideoState(String(chatId), {
          is_playing: newPlayingState,
          current_time: currentTimeRef.current,
          video_id: videoIdRef.current!,
          user_id: String(user?.id || currentUserId),
        });
      }, 300);
    }
  }, [displayVideoId, isLoading, isVideoLoading, chatId, user, currentUserId]);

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
              {isOwnMessage ? 'You' : item.user_name}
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
              heading="Watch together"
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
                Room: wt-{chatId}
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
                {socketConnected ? 'Connected' : 'Disconnected'}
              </Text>
            </View>
            {roomUsers.length > 0 && (
              <Text size={12} style={styles.usersCount}>
                {roomUsers.length} user(s) in room
              </Text>
            )}
          </View>

          {/* YouTube Link Input */}
          <View style={styles.urlInputContainer}>
            <TextInput
              placeholder="Paste YouTube video link here..."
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
                Load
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
                        {isVideoLoading ? 'Loading video...' : 'Preparing...'}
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
                    forceAndroidAutoplay={true}
                    initialPlayerParams={{
                      preventFullScreen: false,
                      controls: true,
                      modestbranding: true,
                      rel: false,
                    }}
                    onReady={() => {
                      console.log('[WatchTogether] Player ready');
                      setIsLoading(false);
                      setIsVideoLoading(false);
                      // Only auto-play if not manually controlled
                      if (!isManualControlRef.current) {
                        setPlaying(true);
                        playingRef.current = true;
                      }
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
                    Paste a YouTube link above to watch
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Video Controls */}
          {displayVideoId && (
            <View style={styles.videoControls}>
              <TouchableOpacity
                style={[
                  styles.playPauseButton,
                  (isLoading || isVideoLoading) && styles.playPauseButtonDisabled,
                ]}
                onPress={handlePlayPause}
                disabled={isLoading || isVideoLoading}>
                <Text size={14} weight="semibold" style={styles.playPauseText}>
                  {playing ? 'Pause' : 'Play'}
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
              Chat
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
                    No messages yet. Start the conversation!
                  </Text>
                </View>
              }
            />
          </View>
        </ScrollView>

        {/* Chat Footer */}
        <View style={styles.footer}>
          <TextInput
            placeholder="Type Something..."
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
          heading="leave"
          subheading="Do you want to leave?"
          button={[
            {
              text: 'Yes',
              onPress: handleLeave,
            },
            {
              text: 'No',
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
