import React, { useEffect, useState, useRef, useCallback } from 'react';
import * as callService from '../../Services/callService';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';
import IncomingCallModal from '../IncomingCallModal';
import { navigationRef } from '../../Utils/navigation';
import {
  initializeCallChannel,
  showCallNotification,
  cancelCallNotification,
  setupNotificationActionHandlers,
} from '../../Services/notifeeCallNotification';

/**
 * GlobalCallNotification Component
 * 
 * This component listens for incoming call invitations globally across the entire app.
 * It displays Notifee notifications when a call is received, regardless of which screen
 * the user is currently on. The notifications work even when the app is in foreground.
 * 
 * The component should be added to App.tsx or a high-level component to ensure
 * it's always active and can receive call notifications from any screen.
 */
const GlobalCallNotification: React.FC = () => {
  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);
  
  const [incomingCall, setIncomingCall] = useState<any>(null);
  const notificationIdRef = useRef<string | null>(null);
  const incomingCallRef = useRef<any>(null);

  // Keep ref in sync with state
  useEffect(() => {
    incomingCallRef.current = incomingCall;
  }, [incomingCall]);

  const handleAcceptCall = useCallback((callData?: any) => {
    const call = callData || incomingCallRef.current;
    if (!call) return;

    console.log('[GlobalCallNotification] ✅ Accepting call:', call.callId);
    
    // Cancel the Notifee notification
    if (notificationIdRef.current) {
      cancelCallNotification(notificationIdRef.current);
      notificationIdRef.current = null;
    }
    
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
    
    // Cancel the Notifee notification
    if (notificationIdRef.current) {
      cancelCallNotification(notificationIdRef.current);
      notificationIdRef.current = null;
    }
    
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

  // Initialize Notifee channel and action handlers on mount
  useEffect(() => {
    // Initialize the call notification channel (Android)
    initializeCallChannel();

    // Set up notification action handlers
    const cleanupNotifee = setupNotificationActionHandlers(
      (notificationData: any) => {
        // Handle accept from notification
        console.log('[GlobalCallNotification] ✅ Call accepted from Notifee notification');
        handleAcceptCall(notificationData);
      },
      (notificationData: any) => {
        // Handle decline from notification
        console.log('[GlobalCallNotification] ❌ Call declined from Notifee notification');
        handleDeclineCall(notificationData);
      },
    );

    return () => {
      cleanupNotifee();
    };
  }, [handleAcceptCall, handleDeclineCall]);

  useEffect(() => {
    if (!currentUserId || currentUserId === '0') {
      console.log('[GlobalCallNotification] No user ID, skipping call listener setup');
      return;
    }

    console.log('[GlobalCallNotification] Setting up global call listener for user:', currentUserId);

    // Listen for incoming call invitations globally
    const cleanupCallInvitation = callService.onCallInvitation(
      currentUserId,
      async (data: any) => {
        console.log('[GlobalCallNotification] 📞 Incoming call invitation received:', data);
        setIncomingCall(data);

        // Show Notifee notification
        const notificationId = await showCallNotification({
          callId: data.callId,
          callerName: data.callerName || 'Unknown',
          callerImage: data.callerImage,
          callType: data.callType || 'video',
          callerUserId: data.callerUserId,
          chatId: data.chatId,
        });

        if (notificationId) {
          notificationIdRef.current = notificationId;
        }
      },
    );

    // Listen for call ended events to clear the notification
    const cleanupCallEnded = callService.onCallEnded(
      currentUserId,
      (data: any) => {
        console.log('[GlobalCallNotification] 📞 Call ended, clearing notification:', data);
        
        // Cancel the Notifee notification if it exists
        if (notificationIdRef.current) {
          cancelCallNotification(notificationIdRef.current);
          notificationIdRef.current = null;
        }
        
        setIncomingCall(null);
      },
    );

    // Cleanup listeners on unmount
    return () => {
      console.log('[GlobalCallNotification] Cleaning up call listeners');
      
      // Cancel any active notification
      if (notificationIdRef.current) {
        cancelCallNotification(notificationIdRef.current);
        notificationIdRef.current = null;
      }
      
      cleanupCallInvitation();
      cleanupCallEnded();
    };
  }, [currentUserId]);


  return (
    <>
      {/* Optional: Keep the modal as a fallback UI (you can remove this if you only want Notifee notifications) */}
      <IncomingCallModal
        visible={!!incomingCall}
        callerName={incomingCall?.callerName || 'Unknown'}
        callerImage={incomingCall?.callerImage}
        callType={incomingCall?.callType || 'video'}
        onAccept={() => handleAcceptCall()}
        onDecline={() => handleDeclineCall()}
      />
    </>
  );
};

export default GlobalCallNotification;
