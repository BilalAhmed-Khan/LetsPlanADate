import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import chatSocket from '../../Services/socket';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';
import { setAgoraIncomingCall, updateAgoraIncomingCallInfo, clearAgoraIncomingCall } from '../../Redux/Slice/AgoraCallSlice';
import { useGetChatListQuery } from '../../Redux/Apis/Chat';
import useCallRingtone from '../../Hooks/useCallRingtone';
import agoraRtmCallService from '../../Services/agoraRtmCallService';
import { AGORA_SIGNALING_TOKEN } from '../../config/agora';

/**
 * GlobalCallNotification Component
 *
 * Listens for incoming calls (socket call_invite + Agora RTM) and shows in-app modal only.
 * No Notifee used for audio/video calls – overlay + ringtone/vibration only.
 */
const GlobalCallNotification: React.FC = () => {
  const dispatch = useDispatch();
  const currentUser = useAppSelector(selectUser) as any;
  const authToken = useAppSelector((state: any) => state.auth?.token);
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);
  
  const { data: chatListData } = useGetChatListQuery({}, { 
    refetchOnReconnect: true,
    skip: !currentUserId || currentUserId === '0'
  });

  const cleanupFunctionsRef = useRef<Map<string, () => void>>(new Map());
  const [socketConnected, setSocketConnected] = useState(false);
  const { stopRinging } = useCallRingtone();
  const activeCallIdsRef = useRef<Set<string>>(new Set());
  // Ref to hold the latest chat list data for use in callbacks
  const chatListDataRef = useRef<any>(null);
  // Track currently displayed incoming call to prevent duplicates from socket + RTM
  const currentIncomingCallRef = useRef<{ chatId: string; callerId: string; timestamp: number } | null>(null);
  // Cooldown period after dismissing a call to prevent the other source from showing overlay (ms)
  const DUPLICATE_PREVENTION_COOLDOWN_MS = 3000;
  
  // Keep the ref updated with the latest chat list data
  useEffect(() => {
    chatListDataRef.current = chatListData;
  }, [chatListData]);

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
      let callerName = '';
      let callerImage: string | null = null;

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

      // Check if a call was recently handled (accepted/declined) - global check
      if (agoraRtmCallService.wasCallRecentlyHandled()) {
        console.log('[GlobalCallNotification] ⚠️ RTM call ignored (call was recently handled)');
        return;
      }

      // Check for duplicate incoming call (prevent socket + RTM both showing overlay)
      const now = Date.now();
      const currentCall = currentIncomingCallRef.current;
      if (currentCall) {
        const isSameCall = currentCall.chatId === chatId || currentCall.callerId === callerId;
        const isWithinCooldown = (now - currentCall.timestamp) < DUPLICATE_PREVENTION_COOLDOWN_MS;
        if (isSameCall && isWithinCooldown) {
          console.log('[GlobalCallNotification] ⚠️ Duplicate RTM call ignored (already showing/recently dismissed)');
          return;
        }
      }

      // Look up caller info from chat list using chatId (use ref for latest data)
      const chats = chatListDataRef.current?.data;
      if (chats && Array.isArray(chats)) {
        // Try to find chat by chatId first
        let matchedChat = chats.find((chat: any) => String(chat.id) === String(chatId));
        
        // If not found by chatId, try to find by user_id (caller)
        if (!matchedChat) {
          matchedChat = chats.find((chat: any) => String(chat.user_id) === String(callerId));
        }
        
        if (matchedChat) {
          callerName = matchedChat.name || callerName;
          callerImage = matchedChat.image || null;
          console.log('[GlobalCallNotification] ✅ Found caller info from chat list:', { callerName, callerImage });
        }
      }

      console.log('[GlobalCallNotification] 📞 Agora RTM incoming call from:', callerId, { callerName, callerImage });

      // Track this incoming call to prevent duplicates
      currentIncomingCallRef.current = { chatId, callerId, timestamp: now };

      // If we don't have caller name yet, show loading state
      const isLoading = !callerName;

      dispatch(
        setAgoraIncomingCall({
          callerId,
          callerName: callerName || 'Incoming Call',
          callType,
          chatId,
          channelId: channelId || undefined,
          source: 'agora',
          callerImage,
          isLoading,
        }),
      );
    };

    const onInvitationEnded = () => {
      // Update timestamp to prevent duplicate from other source showing up
      if (currentIncomingCallRef.current) {
        currentIncomingCallRef.current.timestamp = Date.now();
      }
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

        // Check if a call was recently handled (accepted/declined) - global check
        if (agoraRtmCallService.wasCallRecentlyHandled()) {
          console.log('[GlobalCallNotification] ⚠️ Socket call ignored (call was recently handled)');
          return;
        }

        // Check for duplicate incoming call (prevent socket + RTM both showing overlay)
        const now = Date.now();
        const currentCall = currentIncomingCallRef.current;
        if (currentCall) {
          const isSameCall = currentCall.chatId === chatId || currentCall.callerId === String(otherUserId);
          const isWithinCooldown = (now - currentCall.timestamp) < DUPLICATE_PREVENTION_COOLDOWN_MS;
          if (isSameCall && isWithinCooldown) {
            console.log('[GlobalCallNotification] ⚠️ Duplicate socket call ignored (already showing/recently dismissed)');
            return;
          }
        }

        console.log('[GlobalCallNotification] 📞 Call invite received (socket):', {
          callerName,
          callType,
          callId,
          chatId,
        });

        // Track this incoming call to prevent duplicates
        currentIncomingCallRef.current = { chatId, callerId: String(otherUserId), timestamp: now };

        activeCallIdsRef.current.add(callId);

        // Show in-app incoming call modal (no Notifee)
        dispatch(
          setAgoraIncomingCall({
            callerId: String(otherUserId),
            callerName,
            callType: callType === 'audio' ? 'audio' : 'video',
            chatId,
            source: 'socket',
            callId,
            callerImage: callerImage || null,
          }),
        );
      });

      cleanupFunctionsRef.current.set(`msg-${chatId}`, cleanup);

      // Also set up listener for call ended events to cancel notifications
      if (!cleanupFunctionsRef.current.has(`callEnded-${chatId}`)) {
        console.log(`[GlobalCallNotification] 👂 Setting up call ended listener for chat ${chatId}`);
        
        const callEndedCleanup = chatSocket.onCallEndedByChat(chatId, (data: any) => {
          console.log(`[GlobalCallNotification] 📞 Call ended received for chat ${chatId}:`, data);
          if (data?.callId) {
            activeCallIdsRef.current.delete(data.callId);
            if (activeCallIdsRef.current.size === 0) {
              stopRinging();
            }
            // No Notifee – call flow uses in-app overlay only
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
    };
  }, [chatListData, socketConnected, currentUserId]);

  return null;
};

export default GlobalCallNotification;
