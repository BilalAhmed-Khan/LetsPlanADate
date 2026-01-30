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
    declineTimeoutRef.current = setTimeout(() => {
      declineTimeoutRef.current = null;
      callRingtoneManager.stopRinging();
      if (vibrationIntervalRef.current) {
        clearInterval(vibrationIntervalRef.current);
        vibrationIntervalRef.current = null;
      }
      try {
        if (typeof Vibration.cancel === 'function') Vibration.cancel();
      } catch (_) {}
      dispatch(clearAgoraIncomingCall());
      // Always refuse RTM invitation to notify caller (works for both sources)
      agoraRtmCallService.refuseRemoteInvitation().catch(() => {});
      console.log('[AgoraIncomingCallOverlay] ⏰ Auto-declined after timeout');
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
    
    // Mark call as handled FIRST to prevent duplicate overlays
    agoraRtmCallService.markCallHandled();
    
    callRingtoneManager.stopRinging();
    dispatch(clearAgoraIncomingCall());
    
    // Always try to refuse the RTM invitation to notify the caller
    // This works for both 'agora' and 'socket' sources since both use RTM signaling
    try {
      await agoraRtmCallService.refuseRemoteInvitation();
      console.log('[AgoraIncomingCallOverlay] ✅ Declined call - RTM invitation refused');
    } catch (err) {
      console.error('[AgoraIncomingCallOverlay] Decline error:', err);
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
