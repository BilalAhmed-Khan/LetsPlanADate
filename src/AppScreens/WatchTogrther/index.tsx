import React, {useState, useMemo, useRef, useEffect} from 'react';
import {Image, TouchableOpacity, View, TextInput, ActivityIndicator} from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import {images} from '../../Assets/Images';
import {styles} from './style';
import {widthPixel, heightPixel} from '../../Utils/helpers';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {goBack} from '../../Utils/navigation';
import Text from '../../Components/Text';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import socket from '../../Services/socket';
import useAppSelector from '../../Hooks/useAppSelector';
import {useRoute} from '@react-navigation/native';

const WatchTogether = () => {
  const route = useRoute<any>();
  const { chatId, otherUserId, currentUserId } = route.params || {};
  const authToken = useAppSelector((state: any) => state.auth?.token);
  const [showWarning, setShowWarning] = useState(false);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [isHost, setIsHost] = useState(false);
  const [hostVideoUrl, setHostVideoUrl] = useState('');

  // Extract YouTube video ID from various URL formats
  const extractVideoId = (url: string): string | null => {
    if (!url || typeof url !== 'string') return null;

    // Remove whitespace
    const trimmedUrl = url.trim();
    
    // Pattern 1: youtube.com/watch?v=VIDEO_ID (must extract v parameter specifically, even with other params)
    const watchMatch = trimmedUrl.match(/(?:youtube\.com\/watch\?.*v=|youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/);
    if (watchMatch && watchMatch[1]) {
      return watchMatch[1];
    }

    // Pattern 1b: Extract v parameter from any URL with ?v= or &v=
    const vParamMatch = trimmedUrl.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    if (vParamMatch && vParamMatch[1]) {
      return vParamMatch[1];
    }

    // Pattern 2: youtu.be/VIDEO_ID
    const shortMatch = trimmedUrl.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
    if (shortMatch && shortMatch[1]) {
      return shortMatch[1];
    }

    // Pattern 3: youtube.com/embed/VIDEO_ID
    const embedMatch = trimmedUrl.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch && embedMatch[1]) {
      return embedMatch[1];
    }

    // Pattern 4: youtube.com/v/VIDEO_ID
    const vMatch = trimmedUrl.match(/youtube\.com\/v\/([a-zA-Z0-9_-]{11})/);
    if (vMatch && vMatch[1]) {
      return vMatch[1];
    }

    // Pattern 5: youtube.com/watch?list=PLAYLIST_ID&v=VIDEO_ID (playlist with video)
    const playlistMatch = trimmedUrl.match(/youtube\.com\/watch\?.*[&?]v=([a-zA-Z0-9_-]{11})/);
    if (playlistMatch && playlistMatch[1]) {
      return playlistMatch[1];
    }

    // If it's already just a video ID (11 characters, alphanumeric)
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmedUrl)) {
      return trimmedUrl;
    }

    return null;
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Socket integration for real-time video sharing
  useEffect(() => {
    if (!chatId || initialLoading) return;

    try {
      const idStr = String(chatId);
      const roomName = `wt-${idStr}`;
      
      // Ensure socket carries auth
      if (authToken) {
        // @ts-ignore
        socket.auth = { token: authToken };
      }
      
      if (!socket.connected) {
        try { socket.connect(); } catch (e) {}
      }

      // Join the watch together room using backend format: wt-{chat_id}
      socket.emit('join', { chat_id: idStr });
      socket.emit('join_room', { room: roomName });
      socket.emit('subscribe', { room: roomName });
      
      // Listen for video link from host using backend event name
      const handleVideoLink = (payload: any) => {
        const receivedUrl = payload?.video_url || payload?.url || payload?.link || '';
        const senderId = payload?.user_id || payload?.sender_id;
        
        // Only accept video from the other user (not our own)
        if (receivedUrl && senderId && senderId !== currentUserId) {
          setHostVideoUrl(receivedUrl);
          setYoutubeUrl(receivedUrl);
          setIsHost(false); // If we receive a video, we're the guest
          // Auto-play for guest
          const videoId = extractVideoId(receivedUrl);
          if (videoId) {
            setIsLoading(true);
            setPlaying(false);
          }
        }
      };

      // Listen for host confirmation from backend
      const handleHostStatus = (payload: any) => {
        const isUserHost = payload?.is_host || payload?.host === currentUserId || payload?.user_id === currentUserId;
        if (isUserHost) {
          setIsHost(true);
        } else {
          setIsHost(false);
        }
      };

      // Set up event listeners
      socket.on('watchTogetherEvent', handleVideoLink);
      socket.on('host_status', handleHostStatus);
      socket.on('watch_together_host', handleHostStatus);

      // Emit join event - backend will determine who's first (host)
      socket.emit('join_watch_together', {
        chat_id: idStr,
        room: roomName,
        user_id: currentUserId,
      });

      // Initially assume we're host (first to enter)
      // Backend will send confirmation if we're not
      setIsHost(true);

      // Cleanup function
      return () => {
        // Remove all event listeners
        socket.off('watchTogetherEvent', handleVideoLink);
        socket.off('host_status', handleHostStatus);
        socket.off('watch_together_host', handleHostStatus);
        
        // Leave room on unmount
        socket.emit('leave', { chat_id: idStr });
        socket.emit('leave_room', { room: roomName });
        socket.emit('unsubscribe', { room: roomName });
        socket.emit('leave_watch_together', {
          chat_id: idStr,
          room: roomName,
          user_id: currentUserId,
        });
      };
    } catch (e) {
      console.warn('Socket error in WatchTogether:', e);
    }
  }, [chatId, currentUserId, otherUserId, authToken, initialLoading]);

  const videoId = useMemo(() => extractVideoId(youtubeUrl), [youtubeUrl]);

  const handleUrlChange = (text: string) => {
    setYoutubeUrl(text);
    const videoId = extractVideoId(text);
    if (videoId) {
      setIsLoading(true);
      setPlaying(false);
      
      // If user is host and pasted a valid video link, share it via socket
      if (isHost && chatId && text.trim()) {
        try {
          const idStr = String(chatId);
          const roomName = `wt-${idStr}`;
          // Use backend event name: watchTogetherEvent
          socket.emit('watchTogetherEvent', {
            chat_id: idStr,
            room: roomName,
            video_url: text.trim(),
            link: text.trim(),
            user_id: currentUserId,
          });
        } catch (e) {
          console.warn('Error sharing video link:', e);
        }
      }
    }
  };

  const onStateChange = (state: string) => {
    if (state === 'playing') {
      setIsLoading(false);
      setPlaying(true);
    } else if (state === 'paused') {
      setPlaying(false);
    } else if (state === 'ended') {
      setPlaying(false);
    }
  };

  const handleLeave = () => {
    setShowWarning(false);
    goBack();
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
      {/* Header */}
      <View style={styles.headerWrapper}>
        <Header 
          heading="Watch together"
          headingSize={20}
          weight="bold"
          family="PlusJakartaSans"
          backIcon={true}
          goBack={goBack}
        />
      </View>

      {/* YouTube Link Input */}
      <View style={styles.urlInputContainer}>
        <TextInput
          placeholder={isHost ? "Paste YouTube video link here..." : "Waiting for host to share a video..."}
          style={[styles.urlInput, !isHost && styles.urlInputDisabled]}
          placeholderTextColor="#888"
          value={youtubeUrl}
          onChangeText={handleUrlChange}
          autoCapitalize="none"
          autoCorrect={false}
          editable={isHost}
        />
        {!isHost && youtubeUrl && (
          <Text size={12} weight="medium" family="PlusJakartaSans" style={styles.guestMessage}>
            Watching video shared by host
          </Text>
        )}
      </View>

      {/* Video Player Container */}
      <View style={styles.videoWrapper}>
        <View style={styles.videoContainer}>
          {videoId ? (
            <>
              {isLoading && (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color="#ff6b00" />
                </View>
              )}
              <YoutubePlayer
                height={heightPixel(222)}
                width={widthPixel(333)}
                videoId={videoId}
                play={playing}
                onChangeState={onStateChange}
                onReady={() => {
                  setIsLoading(false);
                  setPlaying(true);
                }}
                onError={(error: string) => {
                  console.warn('YouTube player error: ', error);
                  setIsLoading(false);
                }}
                webViewStyle={styles.youtubePlayer}
                webViewProps={{
                  allowsInlineMediaPlayback: true,
                  mediaPlaybackRequiresUserAction: false,
                }}
              />
              {/* <TouchableOpacity 
                onPress={() => setShowWarning(true)}
                style={styles.leaveButton}>
                <Text size={14} weight="semibold" family="PlusJakartaSans" style={styles.leaveButtonText}>
                  Leave
                </Text>
              </TouchableOpacity> */}
            </>
          ) : (
            <View style={styles.emptyContainer}>
              <Text size={14} weight="medium" family="PlusJakartaSans" style={styles.emptyText}>
                Paste a YouTube link above to watch
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Chat Footer */}
      <View style={styles.footer}>
        <TextInput
          placeholder="Type Something..."
          style={styles.input}
          placeholderTextColor="#888"
        />
        <TouchableOpacity style={styles.sendButton}>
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
    </AppWrapper>
  );
};

export default WatchTogether;
