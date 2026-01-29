import React, { useEffect, useRef } from 'react';
import { Vibration } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectAgoraIncomingCall,
  clearAgoraIncomingCall,
} from '../../Redux/Slice/AgoraCallSlice';
import IncomingCallModal from '../IncomingCallModal';
import agoraRtmCallService from '../../Services/agoraRtmCallService';
import callRingtoneManager from '../../Services/callRingtoneManager';
import { navigate } from '../../Utils/navigation';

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
      if (incomingCall.source === 'agora') {
        agoraRtmCallService.refuseRemoteInvitation().catch(() => {});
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

    if (incomingCall.source === 'agora') {
      try {
        await agoraRtmCallService.acceptRemoteInvitation();
        navigate('AppNavigation', { screen: screenName, params });
      } catch (err) {
        console.error('[AgoraIncomingCallOverlay] Accept error:', err);
      }
    } else {
      navigate('AppNavigation', { screen: screenName, params });
    }
  };

  const handleDecline = async () => {
    if (!incomingCall) return;
    callRingtoneManager.stopRinging();
    dispatch(clearAgoraIncomingCall());
    if (incomingCall.source === 'agora') {
      try {
        await agoraRtmCallService.refuseRemoteInvitation();
      } catch (err) {
        console.error('[AgoraIncomingCallOverlay] Decline error:', err);
      }
    }
  };

  if (!incomingCall) return null;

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

export default AgoraIncomingCallOverlay;
