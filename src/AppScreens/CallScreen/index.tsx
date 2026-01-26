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
import notifee, { AndroidImportance } from '@notifee/react-native';
import { AGORA_APP_ID, AGORA_TOKEN_CHANNEL, AGORA_TEMP_TOKEN } from '../../config/agora';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';
import chatSocket from '../../Services/socket';
import { navigate } from '../../Utils/navigation';
import { useSendMessageMutation } from '../../Redux/Apis/Chat';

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
  // On iOS, show the call UI directly (no overlay). On Android, show "Connecting..." until JoinChannelSuccess.
  const [isConnecting, setIsConnecting] = useState(Platform.OS !== 'ios');

  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);

  const { chatId, callType = 'video', otherUserId, callId, isReceiver = false, name, image, shouldRecall = false } = route.params || ({} as any);
  const [remoteUserJoined, setRemoteUserJoined] = useState(false);
  const callEndedRef = useRef(false);
  const remoteUserJoinedRef = useRef(false); // Track remote user status with ref for immediate checks
  const channelJoinedRef = useRef(false); // Track if we've joined the channel

  // Generate call ID helper
  const generateCallId = useCallback((): string => {
    return `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  // Show notification when call ends before user joins
  const showCallEndedNotification = useCallback(async () => {
    if (!name || !chatId || !otherUserId) return;

    try {
      const channelId = await notifee.createChannel({
        id: 'call-ended',
        name: 'Call Ended',
        importance: AndroidImportance.HIGH,
        sound: 'default',
        vibration: true,
      });

      await notifee.displayNotification({
        id: `call-ended-${callId}`,
        title: `${name} ended the call`,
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
          largeIcon: image || undefined,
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
          name: name,
          image: image || '',
          callType: callType,
        },
      });
      console.log('[CallScreen] 📱 Showed call ended notification');
    } catch (error) {
      console.error('[CallScreen] ❌ Error showing call ended notification:', error);
    }
  }, [name, chatId, otherUserId, callId, image, callType]);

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
              
              // Cancel incoming call notification
              notifee.cancelNotification(`call-${callId}`).catch(console.error);
              
              // Show call ended notification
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
        
        // Cancel incoming call notification
        notifee.cancelNotification(`call-${callId}`).catch(console.error);
        
        // Show call ended notification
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
      remoteUserJoinedRef.current = true; // Update ref immediately (synchronous)
      console.log('[CallScreen] ✅ Remote user joined');
      callEndedRef.current = false; // Reset if user joins
    }
  }, [remoteUserJoined]);

  // Handle recall - end current call and refresh screen as caller
  const handleRecall = useCallback(async () => {
    if (!otherUserId || !name || !chatId) {
      console.warn('[CallScreen] Cannot recall: missing user info');
      return;
    }
    
    // First, end the current call
    console.log('[CallScreen] 📞 Ending current call before recall...');
    setCallActive(false);
    
    // Cancel notifications
    if (callId) {
      try {
        await notifee.cancelNotification(`call-${callId}`);
        await notifee.cancelNotification(`call-ended-${callId}`);
        console.log('[CallScreen] ✅ Cancelled notifications for current call:', callId);
      } catch (error) {
        console.error('[CallScreen] ❌ Error cancelling notifications:', error);
      }
    }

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
  useEffect(() => {
    if (callId) {
      const cancelNotification = async () => {
        try {
          await notifee.cancelNotification(`call-${callId}`);
          console.log('[CallScreen] ✅ Cancelled notification for call:', callId);
        } catch (error) {
          console.error('[CallScreen] ❌ Error cancelling notification:', error);
        }
      };
      cancelNotification();
    }
  }, [callId]);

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

    // Cancel notification when call ends
    if (callId) {
      try {
        await notifee.cancelNotification(`call-${callId}`);
        console.log('[CallScreen] ✅ Cancelled notification on call end:', callId);
      } catch (error) {
        console.error('[CallScreen] ❌ Error cancelling notification on call end:', error);
      }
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
  }, [navigation, callId, otherUserId, currentUserId, chatId]);

  // Call end listening removed - using chat messages instead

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
      RemoteUserJoined: () => {
        console.log('[CallScreen] ✅ Remote user joined');
        remoteUserJoinedRef.current = true; // Update ref immediately
        setRemoteUserJoined(true);
        callEndedRef.current = false; // Reset if user joins
        // Modal will be hidden by the useEffect that watches remoteUserJoined
      },
      UserOffline: () => {
        console.log('[CallScreen] ⚠️ Remote user went offline');
        setRemoteUserJoined(false);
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
