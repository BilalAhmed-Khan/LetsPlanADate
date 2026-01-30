import React, { useEffect, useRef } from 'react';
import { Vibration, View, ActivityIndicator, StyleSheet, Modal, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectAgoraIncomingCall,
  clearAgoraIncomingCall,
} from '../../Redux/Slice/AgoraCallSlice';
import IncomingCallModal from '../IncomingCallModal';
import agoraRtmCallService from '../../Services/agoraRtmCallService';
import callRingtoneManager from '../../Services/callRingtoneManager';
import { navigate } from '../../Utils/navigation';
import Text from '../Text';
import chatSocket from '../../Services/socket';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';

const { width: screenWidth } = Dimensions.get('window');

/** Vibrate 400ms every 800ms so it keeps ringing while overlay is visible. */
const VIBRATION_MS = 400;
const VIBRATION_INTERVAL_MS = 800;
const AUTO_DECLINE_SECONDS = 10;

/**
 * Renders in-app incoming call UI (Agora RTM or socket). No Notifee.
 * Continuous vibration + ringtone until Accept/Decline or 10s timeout.
 */
const AgoraIncomingCallOverlay: React.FC = () => {
  const dispatch = useDispatch();
  const incomingCall = useSelector(selectAgoraIncomingCall);
  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);
  const declineTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const vibrationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!incomingCall) return;

    // Keep vibrating continuously while overlay is displayed (both Android and iOS)
    try {
      Vibration.vibrate(VIBRATION_MS);
      vibrationIntervalRef.current = setInterval(() => {
        try {
          Vibration.vibrate(VIBRATION_MS);
        } catch (_) {}
      }, VIBRATION_INTERVAL_MS);
    } catch (_) {}

    callRingtoneManager.startRinging();

    // Auto-decline if not picked up in 10 seconds
    declineTimeoutRef.current = setTimeout(async () => {
      declineTimeoutRef.current = null;
      
      // Save call data before clearing
      const chatId = incomingCall ? String(incomingCall.chatId || '') : '';
      const callId = incomingCall?.callId || '';
      const callType = incomingCall?.callType || 'audio';
      
      console.log('[AgoraIncomingCallOverlay] ⏰ Auto-declining after timeout:', { chatId, callId, callType });
      
      callRingtoneManager.stopRinging();
      if (vibrationIntervalRef.current) {
        clearInterval(vibrationIntervalRef.current);
        vibrationIntervalRef.current = null;
      }
      try {
        if (typeof Vibration.cancel === 'function') Vibration.cancel();
      } catch (_) {}
      
      agoraRtmCallService.markCallHandled();
      dispatch(clearAgoraIncomingCall());
      
      // Try RTM refuse
      try {
        await agoraRtmCallService.refuseRemoteInvitation();
        console.log('[AgoraIncomingCallOverlay] ✅ RTM refused (auto-decline)');
      } catch (_) {
        console.warn('[AgoraIncomingCallOverlay] RTM refuse failed (auto-decline)');
      }
      
      // ALWAYS send call-ended via socket
      if (chatId) {
        try {
          if (chatSocket.isSocketConnected()) {
            chatSocket.sendCallEndedToChat({
              chat_id: chatId,
              callId: callId,
              userId: currentUserId,
              callType: callType,
            });
            console.log('[AgoraIncomingCallOverlay] ✅ Socket call-ended sent (auto-decline)');
          }
        } catch (_) {}
      }
    }, AUTO_DECLINE_SECONDS * 1000);

    return () => {
      if (declineTimeoutRef.current) {
        clearTimeout(declineTimeoutRef.current);
        declineTimeoutRef.current = null;
      }
      if (vibrationIntervalRef.current) {
        clearInterval(vibrationIntervalRef.current);
        vibrationIntervalRef.current = null;
      }
      callRingtoneManager.stopRinging();
      try {
        if (typeof Vibration.cancel === 'function') Vibration.cancel();
      } catch (_) {}
    };
  }, [incomingCall, dispatch]);

  const handleAccept = async () => {
    if (!incomingCall) return;
    
    // Mark call as handled FIRST to prevent duplicate overlays
    agoraRtmCallService.markCallHandled();
    
    callRingtoneManager.stopRinging();
    dispatch(clearAgoraIncomingCall());

    const screenName =
      incomingCall.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
    const params = {
      chatId: incomingCall.chatId,
      callType: incomingCall.callType === 'video' ? 'video' as const : undefined,
      name: incomingCall.callerName,
      image: incomingCall.callerImage ?? null,
      otherUserId: incomingCall.callerId,
      isReceiver: true as const,
      ...(incomingCall.callId && { callId: incomingCall.callId }),
    };

    // Always try to accept the RTM invitation (works for both 'agora' and 'socket' sources)
    // This ensures the RTM invitation is properly handled regardless of which source triggered the overlay
    try {
      await agoraRtmCallService.acceptRemoteInvitation();
      console.log('[AgoraIncomingCallOverlay] ✅ Accepted call - RTM invitation accepted');
    } catch (err) {
      // May fail if there's no RTM invitation (socket-only call) - that's okay
      console.log('[AgoraIncomingCallOverlay] RTM accept skipped (no pending invitation)');
    }

    navigate('AppNavigation', { screen: screenName, params });
  };

  const handleDecline = async () => {
    if (!incomingCall) return;
    
    // Save call data before clearing (needed for socket notification)
    const chatId = String(incomingCall.chatId || '');
    const callId = incomingCall.callId || '';
    const callType = incomingCall.callType || 'audio';
    const callerId = incomingCall.callerId || ''; // The caller's user ID
    
    console.log('[AgoraIncomingCallOverlay] 📞 Declining call:', { chatId, callId, callType, currentUserId, callerId });
    
    // Mark call as handled FIRST to prevent duplicate overlays
    agoraRtmCallService.markCallHandled();
    
    callRingtoneManager.stopRinging();
    dispatch(clearAgoraIncomingCall());
    
    // Try to refuse via RTM (may fail on iOS)
    try {
      await agoraRtmCallService.refuseRemoteInvitation();
      console.log('[AgoraIncomingCallOverlay] ✅ RTM invitation refused');
    } catch (err) {
      console.warn('[AgoraIncomingCallOverlay] RTM refuse failed (expected on iOS):', err);
    }
    
    // Send call-ended via multiple socket methods to ensure caller receives it
    const isConnected = chatSocket.isSocketConnected();
    console.log('[AgoraIncomingCallOverlay] 📞 Socket connected:', isConnected);
    
    if (isConnected) {
      // Method 1: Send to chat-specific event
      if (chatId) {
        try {
          chatSocket.sendCallEndedToChat({
            chat_id: chatId,
            callId: callId,
            userId: currentUserId,
            callType: callType,
          });
          console.log('[AgoraIncomingCallOverlay] ✅ Socket sendCallEndedToChat sent');
        } catch (err) {
          console.warn('[AgoraIncomingCallOverlay] sendCallEndedToChat failed:', err);
        }
      }
      
      // Method 2: Send general callEnded event (may be handled differently by server)
      if (callerId) {
        try {
          chatSocket.sendCallEnded({
            callId: callId,
            userId: currentUserId,
            otherUserId: callerId,
          });
          console.log('[AgoraIncomingCallOverlay] ✅ Socket sendCallEnded sent to caller:', callerId);
        } catch (err) {
          console.warn('[AgoraIncomingCallOverlay] sendCallEnded failed:', err);
        }
      }
      
      // Method 3: Send a message to the chat indicating call was declined
      // This uses the existing message infrastructure which is more reliable
      try {
        chatSocket.sendMessage(
          JSON.stringify({
            type: 'call_declined',
            callId: callId,
            callType: callType,
            declinedBy: currentUserId,
          }),
          chatId,
          currentUserId,
          undefined
        );
        console.log('[AgoraIncomingCallOverlay] ✅ Socket call_declined message sent');
      } catch (err) {
        console.warn('[AgoraIncomingCallOverlay] sendMessage failed:', err);
      }
    } else {
      console.warn('[AgoraIncomingCallOverlay] ⚠️ Socket not connected!');
    }
  };

  if (!incomingCall) return null;

  // Show loader if data is still being fetched
  if (incomingCall.isLoading) {
    return (
      <Modal visible={true} transparent animationType="fade" statusBarTranslucent>
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#E91E63" />
            <Text size={16} family="PlusJakartaSans" weight="medium" style={styles.loadingText}>
              Incoming Call...
            </Text>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <IncomingCallModal
      visible={true}
      callerName={incomingCall.callerName}
      callerImage={incomingCall.callerImage ?? undefined}
      callType={incomingCall.callType}
      onAccept={handleAccept}
      onDecline={handleDecline}
    />
  );
};

const styles = StyleSheet.create({
  loadingOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    width: screenWidth * 0.7,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    color: '#333',
    marginTop: 20,
    textAlign: 'center',
  },
});

export default AgoraIncomingCallOverlay;
