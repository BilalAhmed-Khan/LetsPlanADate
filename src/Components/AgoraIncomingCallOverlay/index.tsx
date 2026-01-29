import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectAgoraIncomingCall,
  clearAgoraIncomingCall,
} from '../../Redux/Slice/AgoraCallSlice';
import IncomingCallModal from '../IncomingCallModal';
import agoraRtmCallService from '../../Services/agoraRtmCallService';
import callRingtoneManager from '../../Services/callRingtoneManager';
import { navigate } from '../../Utils/navigation';

/**
 * Renders an in-app incoming call UI when an Agora RTM call invitation is received.
 * No Notifee – Agora signaling only. Starts ringtone and shows Accept/Decline modal.
 */
const AgoraIncomingCallOverlay: React.FC = () => {
  const dispatch = useDispatch();
  const incomingCall = useSelector(selectAgoraIncomingCall);

  // Start ringtone when we have an incoming call; stop when overlay is cleared (e.g. caller canceled)
  useEffect(() => {
    if (incomingCall) {
      callRingtoneManager.startRinging();
    }
    return () => {
      callRingtoneManager.stopRinging();
    };
  }, [incomingCall]);

  const handleAccept = async () => {
    if (!incomingCall) return;
    callRingtoneManager.stopRinging();
    dispatch(clearAgoraIncomingCall());
    try {
      await agoraRtmCallService.acceptRemoteInvitation();
      const screenName =
        incomingCall.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
      navigate('AppNavigation', {
        screen: screenName,
        params: {
          chatId: incomingCall.chatId,
          callType: incomingCall.callType === 'video' ? 'video' : undefined,
          name: incomingCall.callerName,
          image: null,
          otherUserId: incomingCall.callerId,
          isReceiver: true,
        },
      });
    } catch (err) {
      console.error('[AgoraIncomingCallOverlay] Accept error:', err);
    }
  };

  const handleDecline = async () => {
    if (!incomingCall) return;
    callRingtoneManager.stopRinging();
    dispatch(clearAgoraIncomingCall());
    try {
      await agoraRtmCallService.refuseRemoteInvitation();
    } catch (err) {
      console.error('[AgoraIncomingCallOverlay] Decline error:', err);
    }
  };

  if (!incomingCall) return null;

  return (
    <IncomingCallModal
      visible={true}
      callerName={incomingCall.callerName}
      callerImage={undefined}
      callType={incomingCall.callType}
      onAccept={handleAccept}
      onDecline={handleDecline}
    />
  );
};

export default AgoraIncomingCallOverlay;
