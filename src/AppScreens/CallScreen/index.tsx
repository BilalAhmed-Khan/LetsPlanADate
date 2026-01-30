import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import AgoraUIKit, {
  ChannelProfileType,
  ClientRoleType,
  Layout,
} from 'agora-rn-uikit';
import { RouteProp, useNavigation, useRoute, StackActions } from '@react-navigation/native';
import { AGORA_APP_ID, AGORA_TOKEN_CHANNEL, AGORA_TEMP_TOKEN } from '../../config/agora';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';
import chatSocket from '../../Services/socket';
import agoraRtmCallService from '../../Services/agoraRtmCallService';
import { navigate } from '../../Utils/navigation';
import { useSendMessageMutation } from '../../Redux/Apis/Chat';
import callRingtoneManager from '../../Services/callRingtoneManager';

type CallScreenRouteParams = {
  CallScreen: {
    chatId: string | number;
    callType?: 'video'; // Only video calls are handled here
    name?: string;
    image?: string;
    otherUserId?: string | number | null;
    callId?: string;
    isReceiver?: boolean; // True if joining as receiver (from notification)
    shouldRecall?: boolean; // True if should trigger recall (from notification click)
  };
};

type CallScreenRouteProp = RouteProp<CallScreenRouteParams, 'CallScreen'>;

const CallScreen = () => {
  const route = useRoute<CallScreenRouteProp>();
  const navigation = useNavigation();
  const [sendMessage] = useSendMessageMutation();

  const [hasPermission, setHasPermission] = useState(
    Platform.OS !== 'android',
  );
  const [callActive, setCallActive] = useState(true);
  
  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);

  const { chatId, callType = 'video', otherUserId, callId, isReceiver = false, name, image, shouldRecall = false } = route.params || ({} as any);
  
  // For receivers, don't show connecting loader (they're joining an existing call)
  // For callers on iOS, also skip loader. For callers on Android, show loader briefly.
  const [isConnecting, setIsConnecting] = useState(!isReceiver && Platform.OS !== 'ios');
  const [remoteUserJoined, setRemoteUserJoined] = useState(false);
  const callEndedRef = useRef(false);
  const remoteUserJoinedRef = useRef(false); // Track remote user status with ref for immediate checks
  const channelJoinedRef = useRef(false); // Track if we've joined the channel
  const hasRemoteEverJoinedThisCallRef = useRef(false); // Once true, never run no-answer timer (both on call)
  const rtmInvitationAcceptedRef = useRef(false); // True when LocalInvitationAccepted fired (caller) – clear timeout immediately
  const navigationRef = useRef(navigation); // Ref to hold navigation for use in callbacks
  
  // Keep navigation ref updated
  useEffect(() => {
    navigationRef.current = navigation;
  }, [navigation]);

  // Generate call ID helper
  const generateCallId = useCallback((): string => {
    return `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  // Call ended before user joined (notification logic removed; kept for flow)
  const showCallEndedNotification = useCallback(async () => {}, []);

  // Listen for call ended events if we're joining as receiver
  useEffect(() => {
    if (!isReceiver || !callId || !chatId || !channelJoinedRef.current) return;
    if (remoteUserJoinedRef.current || remoteUserJoined) {
      console.log('[CallScreen] ⚠️ Remote user already present - skipping call ended listener');
      return;
    }

    let cleanupFn: (() => void) | null = null;

    // Wait 1 second after joining channel to check if remote user is already present
    const setupTimer = setTimeout(() => {
      // Only set up listeners if no remote user detected
      if (!remoteUserJoinedRef.current && !remoteUserJoined) {
        console.log('[CallScreen] 👂 Setting up call ended listener (receiver mode)');
        
        cleanupFn = chatSocket.onCallEndedByChat(String(chatId), (data: any) => {
          if (data?.callId === callId) {
            // Only show notification if remote user hasn't joined
            if (!remoteUserJoinedRef.current && !remoteUserJoined) {
              console.log('[CallScreen] 📞 Call ended event received - caller already left (no remote user)');
              callEndedRef.current = true;
              showCallEndedNotification();
            } else {
              console.log('[CallScreen] 📞 Call ended event received but remote user is present - ignoring');
            }
          }
        });
      } else {
        console.log('[CallScreen] ✅ Remote user detected during setup - not setting up listeners');
      }
    }, 1000); // Wait 1 second after channel join

    return () => {
      clearTimeout(setupTimer);
      if (cleanupFn) {
        cleanupFn();
      }
    };
  }, [isReceiver, callId, chatId, remoteUserJoined, showCallEndedNotification]);

  // Check if remote user joined after joining channel (if receiver)
  useEffect(() => {
    if (!isReceiver || callEndedRef.current || !channelJoinedRef.current) return;
    if (remoteUserJoinedRef.current || remoteUserJoined) {
      console.log('[CallScreen] ✅ Remote user already present - skipping 3-second check');
      return;
    }

    // Wait 3 seconds after joining channel to check if caller is still there
    const checkTimer = setTimeout(() => {
      // Final check right before showing: verify remote user hasn't joined
      if (!remoteUserJoinedRef.current && !remoteUserJoined && !callEndedRef.current) {
        console.log('[CallScreen] ⚠️ No remote user detected after 3 seconds - caller may have left');
        callEndedRef.current = true;
        showCallEndedNotification();
      } else {
        console.log('[CallScreen] ✅ Remote user detected or call already ended - not showing modal');
      }
    }, 3000);

    // Cancel timer if remote user joins before timeout
    return () => {
      clearTimeout(checkTimer);
    };
  }, [isReceiver, callId, remoteUserJoined, channelJoinedRef.current]);

  // Reset call ended ref when remote user joins
  useEffect(() => {
    if (remoteUserJoined) {
      remoteUserJoinedRef.current = true;
      hasRemoteEverJoinedThisCallRef.current = true; // Both on call – never run no-answer cancel
      console.log('[CallScreen] ✅ Remote user joined');
      callEndedRef.current = false; // Reset if user joins
    }
  }, [remoteUserJoined]);

  // Caller: clear no-answer timeout as soon as callee accepts (RTM), before RTC RemoteUserJoined
  const noAnswerTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Initialize callAccepted by checking if RTM already received acceptance (in case event fired before mount)
  const [callAccepted, setCallAccepted] = useState(() => {
    const alreadyAccepted = !isReceiver && agoraRtmCallService.isLocalInvitationAccepted();
    if (alreadyAccepted) {
      console.log('[CallScreen] 📞 Call was already accepted before mount - initializing callAccepted=true');
      rtmInvitationAcceptedRef.current = true;
    }
    return alreadyAccepted;
  });
  
  useEffect(() => {
    if (isReceiver) return;
    
    // Check again on mount in case the state initializer missed it
    if (agoraRtmCallService.isLocalInvitationAccepted() && !callAccepted) {
      console.log('[CallScreen] 📞 Call was already accepted - updating state');
      rtmInvitationAcceptedRef.current = true;
      setCallAccepted(true);
    }
    
    const clearNoAnswerTimer = () => {
      console.log('[CallScreen] 🔔 RTM LocalInvitationAccepted callback fired - clearing no-answer timeout');
      rtmInvitationAcceptedRef.current = true;
      setCallAccepted(true); // Update state to trigger effect re-run
      if (noAnswerTimeoutRef.current) {
        clearTimeout(noAnswerTimeoutRef.current);
        noAnswerTimeoutRef.current = null;
        console.log('[CallScreen] ✅ No-answer timeout cleared successfully');
      }
    };
    agoraRtmCallService.setOnLocalInvitationAccepted(clearNoAnswerTimer);
    
    // Handle callee declining the call - close caller's screen
    const handleCalleeDeclined = () => {
      console.log('[CallScreen] 📞 Callee declined the call - closing caller screen');
      setCallActive(false);
      if (navigationRef.current?.canGoBack()) {
        navigationRef.current.goBack();
      }
    };
    agoraRtmCallService.setOnLocalInvitationRefused(handleCalleeDeclined);
    
    return () => {
      agoraRtmCallService.setOnLocalInvitationAccepted(null);
      agoraRtmCallService.setOnLocalInvitationRefused(null);
    };
  }, [isReceiver, callAccepted]);

  // Caller: auto-end call when receiver doesn't pick up within 30 seconds (only while still waiting)
  // Note: Timeout is only active when call hasn't been accepted yet
  useEffect(() => {
    if (isReceiver) return;
    
    // Check RTM service directly as well (in case callback wasn't registered in time)
    const rtmAlreadyAccepted = agoraRtmCallService.isLocalInvitationAccepted();
    
    // If call is already accepted or remote user joined, clear any existing timeout and don't set a new one
    if (callAccepted || rtmAlreadyAccepted || remoteUserJoined || hasRemoteEverJoinedThisCallRef.current || rtmInvitationAcceptedRef.current) {
      console.log('[CallScreen] 📞 Call accepted or remote joined - skipping no-answer timeout', {
        callAccepted,
        rtmAlreadyAccepted,
        remoteUserJoined,
        hasRemoteEverJoined: hasRemoteEverJoinedThisCallRef.current,
        rtmAccepted: rtmInvitationAcceptedRef.current,
      });
      if (noAnswerTimeoutRef.current) {
        clearTimeout(noAnswerTimeoutRef.current);
        noAnswerTimeoutRef.current = null;
      }
      return;
    }
    console.log('[CallScreen] ⏱️ Setting 30-second no-answer timeout');
    noAnswerTimeoutRef.current = setTimeout(() => {
      noAnswerTimeoutRef.current = null;
      // Double-check all conditions before ending call - including direct RTM service check
      const rtmAcceptedNow = agoraRtmCallService.isLocalInvitationAccepted();
      if (remoteUserJoinedRef.current || hasRemoteEverJoinedThisCallRef.current || rtmInvitationAcceptedRef.current || rtmAcceptedNow) {
        console.log('[CallScreen] ⏱️ No-answer timeout fired but call is connected - ignoring', { rtmAcceptedNow });
        return;
      }
      console.log('[CallScreen] No answer – ending call after 30 seconds');
      agoraRtmCallService.cancelLocalInvitation().catch(() => {});
      setCallActive(false);
      if (chatId && otherUserId && chatSocket.isSocketConnected()) {
        chatSocket.sendCallEndedToChat({
          chat_id: chatId,
          callId: callId ?? '',
          userId: currentUserId,
          callType: 'video',
        });
      }
      if (navigation.canGoBack()) navigation.goBack();
    }, 30000); // Increased to 30 seconds
    return () => {
      if (noAnswerTimeoutRef.current) {
        clearTimeout(noAnswerTimeoutRef.current);
        noAnswerTimeoutRef.current = null;
      }
    };
  }, [isReceiver, callAccepted, remoteUserJoined, chatId, otherUserId, callId, currentUserId, navigation]);

  // Handle recall - end current call and refresh screen as caller
  const handleRecall = useCallback(async () => {
    if (!otherUserId || !name || !chatId) {
      console.warn('[CallScreen] Cannot recall: missing user info');
      return;
    }
    
    // First, end the current call
    console.log('[CallScreen] 📞 Ending current call before recall...');
    setCallActive(false);

    // Send call ended event for current call
    if (callId && otherUserId && chatSocket.isSocketConnected()) {
      chatSocket.sendCallEndedToChat({
        chat_id: chatId,
        callId: callId,
        userId: currentUserId,
      });
      console.log('[CallScreen] 📞 Sent call ended event for current call:', chatId);
    }

    // Small delay to ensure cleanup completes
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Generate new call ID
    const newCallId = generateCallId();
    
    // Send call message via chat API (this triggers the notification)
    const callMessage = `you called ${name || 'User'}`;
    const callMessageWithMetadata = JSON.stringify({
      type: 'call_invite',
      message: callMessage,
      callId: newCallId,
      callType: 'video',
      chatId: String(chatId),
    });

    try {
      const form = new FormData();
      form.append('chat_id', String(chatId));
      form.append('message', callMessageWithMetadata);
      
      await sendMessage(form).unwrap();
      
      // Send call message via socket (this triggers GlobalCallNotification)
      if (chatSocket.isSocketConnected()) {
        chatSocket.sendMessage(
          callMessageWithMetadata,
          String(chatId),
          currentUserId,
          undefined,
        );
        console.log('[CallScreen] 📞 Call message sent via socket:', callMessageWithMetadata);
      }
    } catch (error) {
      console.error('[CallScreen] ❌ Error sending call message:', error);
    }
    
    // Send call request for new call
    if (chatSocket.isSocketConnected()) {
      chatSocket.sendCallRequest({
        chat_id: chatId,
        extraD: 'Calling...',
        callType: 'video',
        callId: newCallId,
      });
      console.log('[CallScreen] 📞 Sent call request for new call:', newCallId);
    }

    // Send Agora RTM call invitation (recall) so callee gets incoming call signal (channelId must be ≤64 bytes)
    if (otherUserId) {
      agoraRtmCallService.sendLocalInvitation(String(otherUserId), {
        chatId,
        content: JSON.stringify({
          chatId: String(chatId),
          callType: 'video',
          name: name || 'User',
        }),
      }).catch((err) => {
        console.warn('[CallScreen] Agora RTM invite (recall) failed:', err);
      });
    }

    // Replace current screen with new call parameters (refreshes the screen)
    navigation.dispatch(
      StackActions.replace('CallScreen', {
        chatId: chatId,
        callType: 'video',
        name: name,
        image: image,
        otherUserId: otherUserId,
        callId: newCallId,
        isReceiver: false, // We're now the caller
      })
    );
  }, [otherUserId, name, chatId, image, callId, currentUserId, navigation, generateCallId, sendMessage]);

  // Handle recall if shouldRecall flag is set (from notification click)
  useEffect(() => {
    if (shouldRecall && otherUserId && name && chatId) {
      console.log('[CallScreen] 📞 Recall flag set - initiating recall');
      handleRecall();
    }
  }, [shouldRecall, otherUserId, name, chatId, handleRecall]);

  // Ensure this screen only handles video calls
  // Audio calls should use AudioCallScreen
  if (callType !== 'video') {
    console.warn('[CallScreen] This screen only handles video calls. Audio calls should use AudioCallScreen.');
  }

  // Cancel notification when user enters call screen
  // Stop ringtone when call screen mounts (user answered or initiated call)
  useEffect(() => {
    callRingtoneManager.stopRinging();
    console.log('[CallScreen] 🔇 Stopped ringtone on mount');
  }, []);

  // For production with dynamic channels per chat:
  // - Set up a token server OR disable token auth in Agora Console
  // - Use: `chat_${chatId}` as the channel name
  // 
  // For testing with a temp token:
  // - Use AGORA_TOKEN_CHANNEL (must match what token was generated for)
  const channelName = AGORA_TEMP_TOKEN
    ? AGORA_TOKEN_CHANNEL  // Testing: use fixed channel that matches token
    : `chat_${chatId}`;    // Production: unique channel per conversation

  const connectionData = useMemo(
    () => ({
      appId: AGORA_APP_ID,
      channel: channelName,
      rtcToken: AGORA_TEMP_TOKEN ? AGORA_TEMP_TOKEN : undefined,
    }),
    [channelName],
  );
  

  const settings = useMemo(
    () => ({
      layout: Layout.Pin,
      mode: ChannelProfileType.ChannelProfileCommunication,
      role: ClientRoleType.ClientRoleBroadcaster,
      activeSpeaker: true,
      disableRtm: true,
    }),
    [],
  );

  useEffect(() => {
    const requestPermissions = async () => {
      if (Platform.OS !== 'android') {
        setHasPermission(true);
        return;
      }

      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ]);

        const cameraGranted =
          granted['android.permission.CAMERA'] ===
          PermissionsAndroid.RESULTS.GRANTED;
        const audioGranted =
          granted['android.permission.RECORD_AUDIO'] ===
          PermissionsAndroid.RESULTS.GRANTED;

        setHasPermission(cameraGranted && audioGranted);
      } catch (err) {
        console.warn('Permission error', err);
        setHasPermission(false);
      }
    };

    requestPermissions();
  }, []);

  const handleEndCall = useCallback(async (options?: { notifyRemote?: boolean }) => {
    setCallActive(false);
    const notifyRemote = options?.notifyRemote !== false;

    // If caller ends call before receiver picks up, cancel the RTM invitation
    // This will trigger RemoteInvitationCanceled on receiver side to dismiss overlay
    if (!isReceiver && !hasRemoteEverJoinedThisCallRef.current && !rtmInvitationAcceptedRef.current) {
      console.log('[CallScreen] 📞 Caller ending call before pickup - canceling RTM invitation');
      agoraRtmCallService.cancelLocalInvitation().catch((err) => {
        console.warn('[CallScreen] Failed to cancel RTM invitation:', err);
      });
    }

    // Send call ended event to notify the receiver immediately
    if (callId && otherUserId && chatSocket.isSocketConnected()) {
      chatSocket.sendCallEndedToChat({
        chat_id: chatId,
        callId: callId,
        userId: currentUserId,
        callType: 'video',
      });
      console.log('[CallScreen] 📞 Sent call ended event to chat:', chatId);
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation, callId, otherUserId, currentUserId, chatId, isReceiver]);

  // Listen for call ended event from the OTHER user (works for both caller and receiver)
  // This ensures when one user ends the call, the other user's screen also closes
  useEffect(() => {
    if (!chatId || !callActive) return;

    console.log('[CallScreen] 👂 Setting up call ended listener for chat:', chatId);
    // Grace period: ignore call-ended events for the first 2s after mount (Android may replay last event on subscribe)
    const listenerReadyAt = Date.now();
    const GRACE_MS = 2000;

    const cleanupFn = chatSocket.onCallEndedByChat(String(chatId), (data: any) => {
      if (Date.now() - listenerReadyAt < GRACE_MS) {
        console.log('[CallScreen] ⏳ Ignoring call-ended during grace period (stale/replay)', data?.callId);
        return;
      }
      // Only end if the event is from the OTHER user, not from ourselves
      const isOtherUser = data?.userId && String(data.userId) !== String(currentUserId);
      // Be lenient with callId matching - if either side doesn't have callId, still accept
      // This handles iOS decline where callId might be empty or different
      const dataCallId = data?.callId || '';
      const ourCallId = callId || '';
      const isCurrentCall = !ourCallId || !dataCallId || dataCallId === ourCallId;
      
      console.log('[CallScreen] 📞 Call ended event received:', { 
        isOtherUser, 
        isCurrentCall, 
        dataCallId, 
        ourCallId,
        dataUserId: data?.userId,
        currentUserId 
      });
      
      if (isOtherUser && isCurrentCall) {
        console.log('[CallScreen] 📞 Other user ended the call - closing screen');
        setCallActive(false);
        if (navigation.canGoBack()) {
          navigation.goBack();
        }
      }
    });

    return () => {
      if (cleanupFn) {
        cleanupFn();
      }
    };
  }, [chatId, callId, callActive, currentUserId, navigation]);

  // Listen for call_declined message (fallback for iOS which can't use RTM)
  // This uses the regular message channel which is more reliable
  useEffect(() => {
    if (!chatId || !callActive || isReceiver) return; // Only caller needs this

    console.log('[CallScreen] 👂 Setting up call_declined message listener for chat:', chatId);

    const cleanupFn = chatSocket.onMessageReceived(String(chatId), (data: any) => {
      try {
        const messageText = data?.message || data?.text || '';
        const parsed = JSON.parse(messageText);
        
        if (parsed?.type === 'call_declined') {
          const declinedBy = parsed?.declinedBy || '';
          // Make sure it's from the other user
          if (declinedBy && String(declinedBy) !== String(currentUserId)) {
            console.log('[CallScreen] 📞 Received call_declined message from:', declinedBy);
            setCallActive(false);
            if (navigationRef.current?.canGoBack()) {
              navigationRef.current.goBack();
            }
          }
        }
      } catch (_) {
        // Not a JSON message, ignore
      }
    });

    return () => {
      if (cleanupFn) {
        cleanupFn();
      }
    };
  }, [chatId, callActive, isReceiver, currentUserId]);

  const rtcCallbacks = useMemo(
    () => ({
      EndCall: handleEndCall,
      JoinChannelSuccess: () => {
        console.log('[CallScreen] ✅ Successfully joined channel:', channelName);
        channelJoinedRef.current = true; // Mark that we've joined the channel
        // Defer to avoid "Cannot update component (CallScreen) while rendering (RtcConfigure)"
        // — RtcConfigure/Create may invoke this during a state update.
        setTimeout(() => setIsConnecting(false), 0);
      },
      // Handle remote user joining (signature: connection, remoteUid, elapsed)
      UserJoined: (_connection: any, remoteUid: number, _elapsed: number) => {
        console.log('[CallScreen] ✅ Remote user joined (UserJoined), uid:', remoteUid);
        remoteUserJoinedRef.current = true;
        hasRemoteEverJoinedThisCallRef.current = true;
        rtmInvitationAcceptedRef.current = true;
        if (noAnswerTimeoutRef.current) {
          clearTimeout(noAnswerTimeoutRef.current);
          noAnswerTimeoutRef.current = null;
        }
        setRemoteUserJoined(true);
        callEndedRef.current = false;
        setIsConnecting(false);
      },
      // Handle remote user leaving (signature: connection, remoteUid, reason)
      UserOffline: (_connection: any, remoteUid: number, reason: number) => {
        console.log('[CallScreen] ⚠️ Remote user offline (UserOffline), uid:', remoteUid, 'reason:', reason);
        remoteUserJoinedRef.current = false;
        setRemoteUserJoined(false);
        if (hasRemoteEverJoinedThisCallRef.current) {
          console.log('[CallScreen] 📞 Remote user left after being connected - ending call');
          setCallActive(false);
          if (navigationRef.current?.canGoBack()) {
            navigationRef.current.goBack();
          }
        }
      },
    }),
    [handleEndCall, channelName],
  );

  

  if (!hasPermission && Platform.OS === 'android') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <Text style={styles.permissionText}>
          Camera & microphone permissions are required to start the call.
        </Text>
      </SafeAreaView>
    );
  }

  if (!callActive) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      {isConnecting && (
        <View style={styles.connectingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.connectingText}>Connecting...</Text>
        </View>
      )}
      <AgoraUIKit
        connectionData={connectionData}
        settings={settings}
        rtcCallbacks={rtcCallbacks}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionText: {
    flex: 1,
    color: '#fff',
    textAlign: 'center',
    textAlignVertical: 'center',
    paddingHorizontal: 16,
    fontSize: 16,
  },
  connectingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 10,
  },
  connectingText: {
    color: '#fff',
    marginTop: 16,
    fontSize: 18,
  },
});

export default CallScreen;


// import React, { useCallback, useEffect, useMemo, useState, useContext, useRef } from 'react';
// import {
//   SafeAreaView,
//   StatusBar,
//   StyleSheet,
//   PermissionsAndroid,
//   Platform,
//   Text,
//   View,
//   ActivityIndicator,
// } from 'react-native';
// import {
//   ChannelProfileType,
//   ClientRoleType,
//   Layout,
// } from 'agora-rn-uikit';
// // Import custom UI components from internal paths
// import { PropsProvider } from 'agora-rn-uikit/src/Contexts/PropsContext';
// import RtcConfigure from 'agora-rn-uikit/src/RtcConfigure';
// import MaxVideoView from 'agora-rn-uikit/src/Views/MaxVideoView';
// import { MaxUidConsumer } from 'agora-rn-uikit/src/Contexts/MaxUidContext';
// import LocalAudioMute from 'agora-rn-uikit/src/Controls/Local/LocalAudioMute';
// import SwitchCamera from 'agora-rn-uikit/src/Controls/Local/SwitchCamera';
// import EndCall from 'agora-rn-uikit/src/Controls/Local/EndCall';
// import { ToggleState } from 'agora-rn-uikit/src/Contexts/PropsContext';
// import RtcContext from 'agora-rn-uikit/src/Contexts/RtcContext';
// import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
// import { AGORA_APP_ID, AGORA_TOKEN_CHANNEL, AGORA_TEMP_TOKEN } from '../../config/agora';
// import * as callService from '../../Services/callService';
// import useAppSelector from '../../Hooks/useAppSelector';
// import { selectUser } from '../../Redux/Slice/AuthSlice';

// type CallScreenRouteParams = {
//   CallScreen: {
//     chatId: string | number;
//     callType?: 'video';
//     otherUserId?: string | number | null;
//     callId?: string;
//   };
// };

// type CallScreenRouteProp = RouteProp<CallScreenRouteParams, 'CallScreen'>;

// // Component to disable video immediately when RTC engine is available
// const VideoDisabler: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const rtcContext = useContext(RtcContext);
//   const hasDisabledRef = useRef(false);

//   useEffect(() => {
//     const disableVideo = async () => {
//       if (rtcContext?.RtcEngine && !hasDisabledRef.current) {
//         try {
//           // Use enableLocalVideo(false) to actually disable the camera
//           await rtcContext.RtcEngine.enableLocalVideo(false);
//           // Also mute the stream as a backup
//           rtcContext.RtcEngine.muteLocalVideoStream(true);
//           console.log('Camera disabled by default');
//           hasDisabledRef.current = true;
//           return true;
//         } catch (err: any) {
//           console.warn('Failed to disable video:', err);
//           return false;
//         }
//       }
//       return false;
//     };

//     // Try immediately
//     disableVideo().then((success) => {
//       if (!success) {
//         // If immediate attempt failed, try with a small delay
//         const timeoutId = setTimeout(() => {
//           disableVideo();
//         }, 100);

//         // Also set up an interval to keep trying
//         const intervalId = setInterval(() => {
//           disableVideo().then((success) => {
//             if (success) {
//               clearInterval(intervalId);
//             }
//           });
//         }, 200);

//         return () => {
//           clearTimeout(timeoutId);
//           clearInterval(intervalId);
//         };
//       }
//     });
//   }, [rtcContext?.RtcEngine]);

//   return <>{children}</>;
// };

// const CallScreen = () => {
//   const route = useRoute<CallScreenRouteProp>();
//   const navigation = useNavigation();

//   const [hasPermission, setHasPermission] = useState(
//     Platform.OS !== 'android',
//   );
//   const [callActive, setCallActive] = useState(true);
//   const [isConnecting, setIsConnecting] = useState(true);

//   const currentUser = useAppSelector(selectUser) as any;
//   const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);

//   const { chatId, callType = 'video', otherUserId, callId } =
//     route.params || ({} as any);

//   if (callType !== 'video') {
//     console.warn(
//       '[CallScreen] This screen only handles VIDEO calls. Use AudioCallScreen for audio.',
//     );
//   }

//   /* ---------------------------------- */
//   /* Channel & Connection               */
//   /* ---------------------------------- */

//   const channelName = AGORA_TEMP_TOKEN
//     ? AGORA_TOKEN_CHANNEL
//     : `chat_${chatId}`;

//   /* ---------------------------------- */
//   /* RTC Props for PropsContext         */
//   /* ---------------------------------- */

//   /* ---------------------------------- */
//   /* RTC Props for PropsContext         */
//   /* ---------------------------------- */

//   const rtcProps = useMemo(
//     () => ({
//       appId: AGORA_APP_ID,
//       channel: channelName,
//       token: AGORA_TEMP_TOKEN || undefined,
//       uid: 0, // 0 means Agora will assign a UID
//       layout: Layout.Pin,
//       mode: ChannelProfileType.ChannelProfileCommunication,
//       role: ClientRoleType.ClientRoleBroadcaster,
//       activeSpeaker: true,
//       disableRtm: true,
//     }),
//     [channelName],
//   );

//   /* ---------------------------------- */
//   /* Permissions                        */
//   /* ---------------------------------- */

//   useEffect(() => {
//     const requestPermissions = async () => {
//       if (Platform.OS !== 'android') {
//         setHasPermission(true);
//         return;
//       }

//       try {
//         const granted = await PermissionsAndroid.requestMultiple([
//           PermissionsAndroid.PERMISSIONS.CAMERA,
//           PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
//         ]);

//         setHasPermission(
//           granted['android.permission.CAMERA'] === PermissionsAndroid.RESULTS.GRANTED &&
//           granted['android.permission.RECORD_AUDIO'] === PermissionsAndroid.RESULTS.GRANTED,
//         );
//       } catch (err) {
//         console.warn('Permission error', err);
//         setHasPermission(false);
//       }
//     };

//     requestPermissions();
//   }, []);

//   /* ---------------------------------- */
//   /* End Call                           */
//   /* ---------------------------------- */

//   const handleEndCall = useCallback(() => {
//     setCallActive(false);

//     if (callId && otherUserId && currentUserId) {
//       callService.endCall({
//         callId,
//         userId: currentUserId,
//         otherUserId: String(otherUserId),
//       });
//     }

//     if (navigation.canGoBack()) {
//       navigation.goBack();
//     }
//   }, [navigation, callId, otherUserId, currentUserId]);

//   /* ---------------------------------- */
//   /* Agora Callbacks                    */
//   /* ---------------------------------- */

//   const callbacks = useMemo(
//     () => ({
//       EndCall: handleEndCall,
//       JoinChannelSuccess: (connection: any, elapsed: any) => {
//         console.log('Successfully joined channel:', channelName);
//         setIsConnecting(false);
//       },
//     }),
//     [handleEndCall, channelName],
//   );

//   /* ---------------------------------- */
//   /* Props Context Value                */
//   /* ---------------------------------- */

//   const agoraProps = useMemo(
//     () => ({
//       rtcProps,
//       callbacks,
//     }),
//     [rtcProps, callbacks],
//   );

//   /* ---------------------------------- */
//   /* Guards                             */
//   /* ---------------------------------- */

//   if (!hasPermission && Platform.OS === 'android') {
//     return (
//       <SafeAreaView style={styles.container}>
//         <StatusBar barStyle="light-content" backgroundColor="#000" />
//         <Text style={styles.permissionText}>
//           Camera & microphone permissions are required to start the call.
//         </Text>
//       </SafeAreaView>
//     );
//   }

//   if (!callActive) return null;

//   /* ---------------------------------- */
//   /* UI                                */
//   /* ---------------------------------- */

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="light-content" backgroundColor="#000" />

//       {isConnecting && (
//         <View style={styles.connectingOverlay}>
//           <ActivityIndicator size="large" color="#fff" />
//           <Text style={styles.connectingText}>Connecting...</Text>
//         </View>
//       )}

//       <PropsProvider value={agoraProps}>
//         <RtcConfigure>
//           <VideoDisabler>
//             <MaxUidConsumer>
//               {(maxUsers) =>
//                 maxUsers[0] ? (
//                   <MaxVideoView user={maxUsers[0]} />
//                 ) : (
//                   <MaxVideoView
//                     user={{
//                       uid: 'local',
//                       audio: ToggleState.enabled,
//                       video: ToggleState.disabled,
//                       streamType: 'high',
//                     }}
//                   />
//                 )
//               }
//             </MaxUidConsumer>

//             {/* Bottom Controls */}
//             <View style={styles.controls}>
//               <LocalAudioMute />
//               <SwitchCamera />
//               <EndCall />
//             </View>
//           </VideoDisabler>
//         </RtcConfigure>
//       </PropsProvider>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000',
//   },
//   permissionText: {
//     flex: 1,
//     color: '#fff',
//     textAlign: 'center',
//     textAlignVertical: 'center',
//     paddingHorizontal: 16,
//     fontSize: 16,
//   },
//   connectingOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     zIndex: 10,
//   },
//   connectingText: {
//     color: '#fff',
//     marginTop: 16,
//     fontSize: 18,
//   },
//   controls: {
//     position: 'absolute',
//     bottom: 40,
//     left: 0,
//     right: 0,
//     flexDirection: 'row',
//     justifyContent: 'space-evenly',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
// });

// export default CallScreen;
