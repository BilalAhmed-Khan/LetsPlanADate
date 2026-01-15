import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { AGORA_APP_ID, AGORA_TOKEN_CHANNEL, AGORA_TEMP_TOKEN } from '../../config/agora';
import * as callService from '../../Services/callService';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';

type CallScreenRouteParams = {
  CallScreen: {
    chatId: string | number;
    callType?: 'video'; // Only video calls are handled here
    name?: string;
    image?: string;
    otherUserId?: string | number | null;
    callId?: string;
  };
};

type CallScreenRouteProp = RouteProp<CallScreenRouteParams, 'CallScreen'>;

const CallScreen = () => {
  const route = useRoute<CallScreenRouteProp>();
  const navigation = useNavigation();

  const [hasPermission, setHasPermission] = useState(
    Platform.OS !== 'android',
  );
  const [callActive, setCallActive] = useState(true);
  const [isConnecting, setIsConnecting] = useState(true);

  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);

  const { chatId, callType = 'video', otherUserId, callId } = route.params || ({} as any);

  // Ensure this screen only handles video calls
  // Audio calls should use AudioCallScreen
  if (callType !== 'video') {
    console.warn('[CallScreen] This screen only handles video calls. Audio calls should use AudioCallScreen.');
  }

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

  const handleEndCall = useCallback(() => {
    setCallActive(false);

    // Send call ended event if we have the necessary info
    if (callId && otherUserId && currentUserId) {
      console.log('[CallScreen] 📞 Sending call ended event');
      callService.endCall({
        callId: callId,
        userId: currentUserId,
        otherUserId: String(otherUserId),
      });
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation, callId, otherUserId, currentUserId]);

  const rtcCallbacks = useMemo(
    () => ({
      EndCall: handleEndCall,
      JoinChannelSuccess: () => {
        console.log('Successfully joined channel:', channelName);
        setIsConnecting(false);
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