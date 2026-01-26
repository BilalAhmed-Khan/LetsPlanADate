import React, { useEffect, useState, useRef, useCallback } from 'react';
import Toast from 'react-native-toast-message';
import * as callService from '../../Services/callService';
import agoraSignaling, { DebugSignalEvent } from '../../Services/agoraSignalingService';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';
import IncomingCallModal from '../IncomingCallModal';
import { navigationRef } from '../../Utils/navigation';

/**
 * GlobalCallNotification Component
 * 
 * This component listens for incoming call invitations globally across the entire app.
 * It displays an incoming call modal when a call is received, regardless of which screen
 * the user is currently on.
 * 
 * The component should be added to App.tsx or a high-level component to ensure
 * it's always active and can receive call notifications from any screen.
 */
const GlobalCallNotification: React.FC = () => {
  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);
  
  const [incomingCall, setIncomingCall] = useState<any>(null);
  const incomingCallRef = useRef<any>(null);

  // Keep ref in sync with state
  useEffect(() => {
    incomingCallRef.current = incomingCall;
  }, [incomingCall]);

  const handleAcceptCall = useCallback((callData?: any) => {
    const call = callData || incomingCallRef.current;
    if (!call) return;

    console.log('[GlobalCallNotification] ✅ Accepting call:', call.callId);
    
    // Send accept response
    callService.acceptCall({
      callId: call.callId,
      userId: currentUserId,
      callerUserId: call.callerUserId,
      callType: call.callType,
    });

    // Navigate to appropriate call screen based on call type
    const screenName = call.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
    
    try {
      // Use navigationRef for global navigation
      if (navigationRef.isReady()) {
        navigationRef.navigate('AppNavigation', {
          screen: screenName,
          params: {
            chatId: call.chatId,
            callType: call.callType === 'video' ? 'video' : undefined,
            name: call.callerName,
            image: call.callerImage,
            otherUserId: call.callerUserId,
            callId: call.callId,
          },
        });
      } else {
        console.warn('[GlobalCallNotification] Navigation not ready, will retry...');
        // Retry after a short delay
        setTimeout(() => {
          if (navigationRef.isReady()) {
            navigationRef.navigate('AppNavigation', {
              screen: screenName,
              params: {
                chatId: call.chatId,
                callType: call.callType === 'video' ? 'video' : undefined,
                name: call.callerName,
                image: call.callerImage,
                otherUserId: call.callerUserId,
                callId: call.callId,
              },
            });
          }
        }, 500);
      }
    } catch (error) {
      console.error('[GlobalCallNotification] Error navigating to call screen:', error);
    }

    // Clear the incoming call state
    setIncomingCall(null);
  }, [currentUserId]);

  const handleDeclineCall = useCallback((callData?: any) => {
    const call = callData || incomingCallRef.current;
    if (!call) return;

    console.log('[GlobalCallNotification] ❌ Declining call:', call.callId);
    
    // Send reject response
    callService.rejectCall({
      callId: call.callId,
      userId: currentUserId,
      callerUserId: call.callerUserId,
      callType: call.callType,
    });

    // Clear the incoming call state
    setIncomingCall(null);
  }, [currentUserId]);


  // Debug toast for outgoing call signaling
  useEffect(() => {
    if (!__DEV__) return;

    const cleanup = agoraSignaling.onDebug((event: DebugSignalEvent) => {
      if (
        event.direction === 'outgoing' &&
        event.signalType === 'callInvitation'
      ) {
        if (event.status === 'sent') {
          Toast.show({
            type: 'info',
            text1: 'Call signal sent',
            text2: `To user ${event.targetUserId ?? 'unknown'}`,
          });
        } else if (event.status === 'queued') {
          Toast.show({
            type: 'info',
            text1: 'Call signal queued',
            text2: 'Waiting for Signaling login...',
          });
        } else if (event.status === 'failed') {
          Toast.show({
            type: 'error',
            text1: 'Call signal failed',
            text2: `To user ${event.targetUserId ?? 'unknown'}`,
          });
        }
      }
    });

    return cleanup;
  }, []);

  useEffect(() => {
    if (!currentUserId || currentUserId === '0') {
      console.log('[GlobalCallNotification] No user ID, skipping call listener setup');
      return;
    }

    console.log('[GlobalCallNotification] Setting up global call listener for user:', currentUserId);

    // Listen for incoming call invitations globally
    const cleanupCallInvitation = callService.onCallInvitation(
      currentUserId,
      (data: any) => {
        console.log('[GlobalCallNotification] 📞 Incoming call invitation received:', data);
        setIncomingCall(data);
      },
    );

    // Listen for call ended events to clear the notification
    const cleanupCallEnded = callService.onCallEnded(
      currentUserId,
      (data: any) => {
        console.log('[GlobalCallNotification] 📞 Call ended:', data);
        setIncomingCall(null);
      },
    );

    // Cleanup listeners on unmount
    return () => {
      console.log('[GlobalCallNotification] Cleaning up call listeners');
      cleanupCallInvitation();
      cleanupCallEnded();
    };
  }, [currentUserId]);


  return (
    <IncomingCallModal
      visible={!!incomingCall}
      callerName={incomingCall?.callerName || 'Unknown'}
      callerImage={incomingCall?.callerImage}
      callType={incomingCall?.callType || 'video'}
      onAccept={() => handleAcceptCall()}
      onDecline={() => handleDeclineCall()}
    />
  );
};

export default GlobalCallNotification;
