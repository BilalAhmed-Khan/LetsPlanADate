import React, { useEffect, useRef, useState } from 'react';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import { useDispatch } from 'react-redux';
import chatSocket from '../../Services/socket';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';
import { setAgoraIncomingCall, clearAgoraIncomingCall } from '../../Redux/Slice/AgoraCallSlice';
import { useGetChatListQuery } from '../../Redux/Apis/Chat';
import { navigate } from '../../Utils/navigation';
import useCallRingtone from '../../Hooks/useCallRingtone';
import agoraRtmCallService from '../../Services/agoraRtmCallService';
import { AGORA_SIGNALING_TOKEN } from '../../config/agora';

/**
 * GlobalCallNotification Component
 *
 * Listens for:
 * 1. call_invite messages from socket – shows Notifee notifications for incoming calls.
 * 2. Agora RTM remote call invitations – in-app overlay only (no Notifee); ringtone + Accept/Decline modal.
 */
const GlobalCallNotification: React.FC = () => {
  const dispatch = useDispatch();
  const currentUser = useAppSelector(selectUser) as any;
  const authToken = useAppSelector((state: any) => state.auth?.token);
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);
  
  // Get chat list to know which chatIds to listen for
  const { data: chatListData } = useGetChatListQuery({}, { 
    refetchOnReconnect: true,
    skip: !currentUserId || currentUserId === '0' // Skip if no user
  });

  // Track cleanup functions for all listeners
  const cleanupFunctionsRef = useRef<Map<string, () => void>>(new Map());
  const messageCleanupRef = useRef<(() => void) | null>(null);
  const [socketConnected, setSocketConnected] = useState(false);
  
  // Ringtone hook for call notifications
  const { startRinging, stopRinging } = useCallRingtone();
  
  // Track active call IDs to manage ringtone
  const activeCallIdsRef = useRef<Set<string>>(new Set());

  // Initialize Notifee and set up notification handlers
  useEffect(() => {
    const initializeNotifee = async () => {
      try {
        // Request notification permissions
        await notifee.requestPermission();
        
        // Create a channel for call notifications (Android)
        const channelId = await notifee.createChannel({
          id: 'incoming-calls',
          name: 'Incoming Calls',
          importance: AndroidImportance.HIGH,
          sound: 'default',
          vibration: true,
          vibrationPattern: [300, 500],
          visibility: 1, // Public visibility
        });

        console.log('[GlobalCallNotification] ✅ Notifee initialized, channel:', channelId);

        // Handle notification press events
        return notifee.onForegroundEvent(({ type, detail }) => {
          if (type === EventType.PRESS) {
            console.log('[GlobalCallNotification] 📱 Notification pressed:', detail.notification?.data);
            const data = detail.notification?.data;
            
            // Handle call ended notification - trigger recall
            if (data?.type === 'call_ended' && data?.chatId && data?.otherUserId) {
              // Stop ringing if it was active for this call
              if (data?.callId) {
                activeCallIdsRef.current.delete(String(data.callId));
                stopRinging();
              }
              
              const screenName: string = data.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
              navigate('AppNavigation', {
                screen: screenName,
                params: {
                  chatId: String(data.chatId),
                  callType: data.callType === 'video' ? 'video' : undefined,
                  name: data.name || 'Unknown',
                  image: data.image || null,
                  otherUserId: data.otherUserId,
                  isReceiver: false, // We're initiating the recall
                  shouldRecall: true, // Flag to trigger recall
                },
              });
            }
            // Handle incoming call notification - user is answering (socket-based calls only; Agora uses in-app overlay)
            else if (data?.callId && data?.chatId && data?.callType) {
              activeCallIdsRef.current.delete(String(data.callId));
              stopRinging();

              const screenName: string =
                data.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
              navigate('AppNavigation', {
                screen: screenName,
                params: {
                  chatId: String(data.chatId),
                  callType: data.callType === 'video' ? 'video' : undefined,
                  name: data.callerName || 'Unknown',
                  image: data.callerImage || null,
                  otherUserId: data.otherUserId,
                  callId: data.callId,
                  isReceiver: true,
                },
              });
            }
          }
          
          // Stop ringing when notification is dismissed
          if (type === EventType.DISMISSED) {
            const data = detail.notification?.data;
            if (data?.callId) {
              activeCallIdsRef.current.delete(String(data.callId));
              if (activeCallIdsRef.current.size === 0) {
                stopRinging();
              }
            }
          }
        });
      } catch (error) {
        console.error('[GlobalCallNotification] ❌ Error initializing Notifee:', error);
      }
    };

    initializeNotifee();
  }, []);

  // Connect socket when component mounts
  useEffect(() => {
    if (!currentUserId || currentUserId === '0' || !authToken) {
      console.log('[GlobalCallNotification] ⚠️ No user or token, skipping socket connection');
      setSocketConnected(false);
      return;
    }

    console.log('[GlobalCallNotification] 🔌 Connecting socket for user:', currentUserId);
    chatSocket.connect(String(currentUserId), authToken);
    setSocketConnected(false);

    // Check connection status with retry
    let retryCount = 0;
    const maxRetries = 20; // 10 seconds max wait
    const checkConnection = setInterval(() => {
      retryCount++;
      if (chatSocket.isSocketConnected()) {
        setSocketConnected(true);
        console.log('[GlobalCallNotification] ✅ Socket connected');
        clearInterval(checkConnection);
      } else if (retryCount >= maxRetries) {
        console.warn('[GlobalCallNotification] ⚠️ Socket connection timeout after', maxRetries, 'retries');
        clearInterval(checkConnection);
      }
    }, 500);

    return () => {
      clearInterval(checkConnection);
    };
  }, [currentUserId, authToken]);

  // Initialize Agora RTM and listen for incoming call invitations (in-app overlay only, no Notifee)
  useEffect(() => {
    if (!currentUserId || currentUserId === '0') {
      return;
    }

    let mounted = true;

    const onAgoraIncomingCall = (remoteInvitation: {
      callerId: string;
      channelId?: string;
      content?: string;
    }) => {
      if (!mounted) return;

      const callerId = remoteInvitation.callerId;
      const channelId = remoteInvitation.channelId || '';
      let chatId = channelId;
      let callType: 'audio' | 'video' = 'audio';
      let callerName = callerId;

      try {
        if (remoteInvitation.content) {
          const parsed = JSON.parse(remoteInvitation.content);
          if (parsed.chatId != null) chatId = String(parsed.chatId);
          if (parsed.callType === 'video') callType = 'video';
          if (parsed.name) callerName = parsed.name;
        }
      } catch (_) {
        // use defaults
      }

      console.log('[GlobalCallNotification] 📞 Agora RTM incoming call from:', callerId);

      // Show in-app incoming call UI (AgoraIncomingCallOverlay); ringtone started there
      dispatch(
        setAgoraIncomingCall({
          callerId,
          callerName,
          callType,
          chatId,
          channelId: channelId || undefined,
        }),
      );
    };

    const onInvitationEnded = () => {
      dispatch(clearAgoraIncomingCall());
      stopRinging();
    };

    agoraRtmCallService
      .initAgoraRtm(
        currentUserId,
        AGORA_SIGNALING_TOKEN || undefined,
        onAgoraIncomingCall,
        onInvitationEnded,
      )
      .catch((err) => {
        console.warn('[GlobalCallNotification] Agora RTM init failed (optional):', err);
      });

    return () => {
      mounted = false;
      agoraRtmCallService.releaseAgoraRtm().catch(() => {});
    };
  }, [currentUserId, dispatch]);

  // Set up listeners for all chats when chat list is available AND socket is connected
  useEffect(() => {
    if (!chatListData?.data || !Array.isArray(chatListData.data)) {
      console.log('[GlobalCallNotification] ⏳ Waiting for chat list...');
      return;
    }

    if (!chatSocket.isSocketConnected() && !socketConnected) {
      console.log('[GlobalCallNotification] ⏳ Waiting for socket connection...');
      // Retry after a short delay
      const retryTimeout = setTimeout(() => {
        if (chatSocket.isSocketConnected()) {
          setSocketConnected(true);
        }
      }, 1000);
      return () => clearTimeout(retryTimeout);
    }

    const chats = chatListData.data;
    console.log('[GlobalCallNotification] 📋 Setting up listeners for', chats.length, 'chats');
    console.log('[GlobalCallNotification] 🔌 Socket connected:', chatSocket.isSocketConnected());

    // Clean up old listeners first
    cleanupFunctionsRef.current.forEach((cleanup) => {
      cleanup();
    });
    cleanupFunctionsRef.current.clear();

    // Set up listeners for call_invite messages from each chat
    chats.forEach((chat: any) => {
      const chatId = String(chat.id);
      
      // Skip if listener already exists
      if (cleanupFunctionsRef.current.has(`msg-${chatId}`)) {
        return;
      }

      console.log(`[GlobalCallNotification] 👂 Setting up message listener for chat ${chatId}`);
      
      const cleanup = chatSocket.onMessageReceived(chatId, (data: any) => {
        // Check if this message is from the current user (caller) - don't show notification
        const senderId = String(data.user_id || data.userId || '');
        if (senderId === currentUserId) {
          console.log('[GlobalCallNotification] ⚠️ Call invite from current user (caller), skipping notification');
          return;
        }

        // Check if this is a call_invite message
        const messageText = data.message || data.text || '';
        let callData: any = null;

        try {
          const parsed = JSON.parse(messageText);
          if (parsed?.type === 'call_invite' && parsed?.callId && parsed?.callType) {
            callData = parsed;
          }
        } catch (e) {
          // Not a JSON message, skip
          return;
        }

        if (!callData) return;

        // Extract caller information
        const callerName = chat.name || data.user_name || 'Unknown';
        const callerImage = chat.image || null;
        const callType = callData.callType || 'video';
        const callId = callData.callId;
        const otherUserId = chat.user_id || data.user_id;

        console.log('[GlobalCallNotification] 📞 Call invite received:', {
          callerName,
          callType,
          callId,
          chatId,
        });

        // Start ringing for incoming call
        activeCallIdsRef.current.add(callId);
        startRinging();

        // Show Notifee notification (works in foreground and background)
        const showNotification = async () => {
          try {
            // Ensure channel exists
            const channelId = await notifee.createChannel({
              id: 'incoming-calls',
              name: 'Incoming Calls',
              importance: AndroidImportance.HIGH,
              sound: 'default',
              vibration: true,
              vibrationPattern: [300, 500],
            });

            await notifee.displayNotification({
              id: `call-${callId}`, // Unique ID for this call
              title: `📞 Incoming ${callType === 'audio' ? 'Audio' : 'Video'} Call`,
              body: `${callerName} is calling you...`,
              android: {
                channelId: channelId,
                importance: AndroidImportance.HIGH,
                pressAction: {
                  id: 'default',
                },
                sound: 'default',
                vibrationPattern: [300, 500],
                ongoing: true,
                autoCancel: false,
                showTimestamp: true,
                smallIcon: 'ic_launcher', // Use app icon
                largeIcon: callerImage || undefined, // Show caller image if available
                visibility: 1, // Public visibility - ensures notification shows in foreground
              },
              ios: {
                sound: 'default',
                foregroundPresentationOptions: {
                  alert: true,
                  badge: true,
                  sound: true,
                },
                categoryId: 'incoming-call',
              },
              data: {
                callId,
                chatId,
                callType,
                callerName,
                callerImage,
                otherUserId: String(otherUserId),
              },
            });
            console.log('[GlobalCallNotification] ✅ Notification displayed (foreground/background)');
          } catch (error) {
            console.error('[GlobalCallNotification] ❌ Error showing notification:', error);
          }
        };

        showNotification();
      });

      cleanupFunctionsRef.current.set(`msg-${chatId}`, cleanup);

      // Also set up listener for call ended events to cancel notifications
      if (!cleanupFunctionsRef.current.has(`callEnded-${chatId}`)) {
        console.log(`[GlobalCallNotification] 👂 Setting up call ended listener for chat ${chatId}`);
        
        const callEndedCleanup = chatSocket.onCallEndedByChat(chatId, async (data: any) => {
          console.log(`[GlobalCallNotification] 📞 Call ended received for chat ${chatId}:`, data);
          
          if (data?.callId) {
            // Stop ringing for this call
            activeCallIdsRef.current.delete(data.callId);
            if (activeCallIdsRef.current.size === 0) {
              stopRinging();
            }
            
            // Cancel incoming call notification
            try {
              await notifee.cancelNotification(`call-${data.callId}`);
              console.log(`[GlobalCallNotification] ✅ Cancelled notification for ended call: ${data.callId}`);
            } catch (error) {
              console.error('[GlobalCallNotification] ❌ Error cancelling notification:', error);
            }

            // Show call ended notification with recall option
            const chatName = chat.name || 'User';
            const chatImage = chat.image || null;
            const otherUserId = chat.user_id || data.user_id;
            const callType = data.callType || 'video'; // Get callType from event data

            try {
              const channelId = await notifee.createChannel({
                id: 'call-ended',
                name: 'Call Ended',
                importance: AndroidImportance.HIGH,
                sound: 'default',
                vibration: true,
              });

              await notifee.displayNotification({
                id: `call-ended-${data.callId}`,
                title: `${chatName} ended the call`,
                body: 'Tap to call back',
                android: {
                  channelId: channelId,
                  importance: AndroidImportance.HIGH,
                  pressAction: {
                    id: 'recall',
                  },
                  sound: 'default',
                  vibrationPattern: [300, 500],
                  autoCancel: true,
                  smallIcon: 'ic_launcher',
                  largeIcon: chatImage || undefined,
                },
                ios: {
                  sound: 'default',
                  foregroundPresentationOptions: {
                    alert: true,
                    badge: true,
                    sound: true,
                  },
                },
                data: {
                  type: 'call_ended',
                  chatId: String(chatId),
                  otherUserId: String(otherUserId),
                  name: chatName,
                  image: chatImage || '',
                  callType: callType,
                },
              });
              console.log(`[GlobalCallNotification] 📱 Showed call ended notification for chat ${chatId} (${callType})`);
            } catch (error) {
              console.error('[GlobalCallNotification] ❌ Error showing call ended notification:', error);
            }
          }
        });

        cleanupFunctionsRef.current.set(`callEnded-${chatId}`, callEndedCleanup);
      }
    });

    // Cleanup function
    return () => {
      console.log('[GlobalCallNotification] 🧹 Cleaning up all listeners');
      // Stop ringing when component unmounts
      stopRinging();
      activeCallIdsRef.current.clear();
      
      cleanupFunctionsRef.current.forEach((cleanup) => {
        cleanup();
      });
      cleanupFunctionsRef.current.clear();
      if (messageCleanupRef.current) {
        messageCleanupRef.current();
        messageCleanupRef.current = null;
      }
    };
  }, [chatListData, socketConnected, currentUserId]);

  return null;
};

export default GlobalCallNotification;
