import React, {useState, useEffect, useMemo, useRef} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
  ActivityIndicator,
  Alert,
  PermissionsAndroid,
  SafeAreaView,
  Clipboard,
  FlatList,
} from 'react-native';
import {useRoute, useFocusEffect, useNavigation} from '@react-navigation/native';
import {
  MeetingProvider,
  useMeeting,
  useParticipant,
  Constants,
  RTCView,
  MediaStream,
} from '@videosdk.live/react-native-sdk';
import {getToken, createMeeting, validateMeeting} from '../../api/videosdk';
import {goBack} from '../../Utils/navigation';
import {images} from '../../Assets/Images';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import Text from '../../Components/Text';

const CallScreen = () => {
  const route = useRoute<any>();
  const {
    chatId,
    callType = 'video',
    name,
    image,
    meetingId: routeMeetingId,
    participantName: routeParticipantName,
  } = route.params || {};

  const [meetingId, setMeetingId] = useState(routeMeetingId || null);
  const [token, setToken] = useState('');
  const [participantName, setParticipantName] = useState(
    routeParticipantName || name || 'Guest',
  );
  const [loading, setLoading] = useState(true);
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const meetingCreationAttempted = useRef(false);
  const [isScreenFocused, setIsScreenFocused] = useState(true);

  // Check if permissions are already granted
  const checkPermissions = async () => {
    if (Platform.OS !== 'android') {
      return true;
    }

    try {
      const cameraCheck = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.CAMERA,
      );
      const audioCheck = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      );

      return cameraCheck && audioCheck;
    } catch (err) {
      console.warn('Error checking permissions:', err);
      return false;
    }
  };

  // Request all required permissions for VideoSDK
  const requestAllPermissions = async () => {
    if (Platform.OS !== 'android') {
      setPermissionsGranted(true);
      return true;
    }

    try {
      const alreadyGranted = await checkPermissions();
      if (alreadyGranted) {
        console.log('✅ Permissions already granted');
        setPermissionsGranted(true);
        return true;
      }

      console.log('📱 Requesting VideoSDK permissions...');

      const cameraResult = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs access to your camera to make video calls.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      const audioResult = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message:
            'This app needs access to your microphone to make video calls.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );

      const cameraGranted = cameraResult === PermissionsAndroid.RESULTS.GRANTED;
      const audioGranted = audioResult === PermissionsAndroid.RESULTS.GRANTED;

      if (!cameraGranted || !audioGranted) {
        const missingPermissions = [];
        if (!cameraGranted) missingPermissions.push('Camera');
        if (!audioGranted) missingPermissions.push('Microphone');

        Alert.alert(
          'Permissions Required',
          `${missingPermissions.join(' and ')} permission${
            missingPermissions.length > 1 ? 's are' : ' is'
          } required for video calls. Please grant ${
            missingPermissions.length > 1
              ? 'these permissions'
              : 'this permission'
          } in app settings.`,
          [
            {text: 'Cancel', style: 'cancel'},
            {
              text: 'Open Settings',
              onPress: async () => {
                try {
                  await PermissionsAndroid.openSettings();
                } catch (err) {
                  console.error('Error opening settings:', err);
                }
              },
            },
          ],
        );
        setPermissionsGranted(false);
        return false;
      }

      await new Promise(resolve => setTimeout(resolve, 800));
      setPermissionsGranted(true);
      return true;
    } catch (err) {
      console.error('❌ Permission request error:', err);
      Alert.alert(
        'Permission Error',
        'An error occurred while requesting permissions. Please try again.',
        [{text: 'OK'}],
      );
      setPermissionsGranted(false);
      return false;
    }
  };

  // Initialize permissions
  useEffect(() => {
    const initPermissions = async () => {
      const hasPermissions = await checkPermissions();
      if (hasPermissions) {
        setPermissionsGranted(true);
      } else {
        await requestAllPermissions();
      }
    };
    initPermissions();
  }, []);

  // Auto-create and join meeting when screen loads
  useEffect(() => {
    const initializeMeeting = async () => {
      if (!permissionsGranted) {
        return;
      }

      try {
        setLoading(true);

        // If meetingId is provided, validate and use it
        if (routeMeetingId) {
          console.log('🔄 Validating existing meeting:', routeMeetingId);
          const authToken = getToken();
          const isValid = await validateMeeting({
            meetingId: routeMeetingId,
            token: authToken,
          });

          if (!isValid) {
            Alert.alert('Error', 'Meeting ID is not valid');
            setLoading(false);
            return;
          }

          setMeetingId(routeMeetingId);
          setToken(authToken);
          setLoading(false);
          console.log('✅ Using existing meeting:', routeMeetingId);
          return;
        }

        // Otherwise, create a new meeting
        if (!meetingCreationAttempted.current) {
          console.log('🚀 Creating new meeting...');
          meetingCreationAttempted.current = true;

          const authToken = getToken();
          const newMeetingId = await createMeeting({token: authToken});

          console.log('✅ Meeting created:', newMeetingId);

          setMeetingId(newMeetingId);
          setToken(authToken);
          setLoading(false);
        }
      } catch (error) {
        console.error('Error initializing meeting:', error);
        Alert.alert('Error', 'Failed to initialize meeting');
        setLoading(false);
        meetingCreationAttempted.current = false;
      }
    };

    if (permissionsGranted) {
      const timer = setTimeout(() => {
        initializeMeeting();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [permissionsGranted, routeMeetingId]);

  const navigation = useNavigation();
  const meetingLeaveRef = useRef<(() => void) | null>(null);

  useFocusEffect(
    React.useCallback(() => {
      setIsScreenFocused(true);
      
      const unsubscribe = navigation.addListener('beforeRemove', (e) => {
        e.preventDefault();
        setIsScreenFocused(false);
        
        if (meetingLeaveRef.current && token && meetingId) {
          console.log('🔙 Back button pressed - leaving meeting first');
          // Navigate first
          navigation.dispatch(e.data.action);
          // Then leave (suppress errors)
          setTimeout(() => {
            try {
              meetingLeaveRef.current?.();
            } catch (error) {
              // Suppress VideoProcessor cleanup errors
              const errorMessage = error?.message || String(error);
              if (
                !errorMessage ||
                (!errorMessage.includes("VideoProcessor") &&
                  !errorMessage.includes("Cannot read property 'stop'"))
              ) {
                console.warn('⚠️ Error leaving meeting on back press:', error);
              }
            }
          }, 100);
        } else {
          navigation.dispatch(e.data.action);
        }
      });

      return () => {
        // When screen loses focus, leave meeting to stop telemetry
        if (meetingLeaveRef.current && token && meetingId) {
          console.log('📱 Screen lost focus - leaving meeting to stop telemetry');
          try {
            meetingLeaveRef.current();
          } catch (error) {
            // Suppress errors
            const errorMessage = error?.message || String(error);
            if (
              !errorMessage ||
              (!errorMessage.includes("VideoProcessor") &&
                !errorMessage.includes("Cannot read property 'stop'"))
            ) {
              console.warn('⚠️ Error leaving meeting on blur:', error);
            }
          }
        }
        setIsScreenFocused(false);
        unsubscribe();
      };
    }, [navigation, token, meetingId]),
  );

  // Show loading screen while setting up
  if (!permissionsGranted || loading || !token || !meetingId) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1178F8" />
          <Text size={16} style={styles.loadingText}>
            {!permissionsGranted 
              ? 'Requesting permissions...' 
              : loading 
              ? 'Setting up meeting...' 
              : 'Preparing call...'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Only render MeetingProvider when screen is focused to prevent telemetry calls when not on screen
  if (!isScreenFocused) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1178F8" />
        </View>
      </SafeAreaView>
    );
  }

  // Render MeetingProvider with Container
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <MeetingProvider
        config={{
          meetingId,
          micEnabled: true,
          webcamEnabled: callType === 'video', // This should enable camera on join
          name: participantName,
          mode: Constants.modes.CONFERENCE,
        }}
        token={token}
        joinWithoutUserInteraction={true}>
        <Container 
          callType={callType}
          onLeaveRef={(leaveFn) => {
            meetingLeaveRef.current = leaveFn;
          }}
        />
      </MeetingProvider>
    </SafeAreaView>
  );
};

// Responsible for managing two view (Speaker & Viewer) based on provided mode
function Container({
  callType,
  onLeaveRef,
}: {
  callType: string;
  onLeaveRef?: (leaveFn: () => void) => void;
}) {
  const { join, leave, localParticipant, enableWebcam, enableMic } = useMeeting({
    onMeetingJoined: () => {
      console.log('✅ Meeting joined successfully');
      // Explicitly enable camera and mic after joining
      if (callType === 'video') {
        setTimeout(() => {
          try {
            console.log('📷 Enabling webcam...');
            enableWebcam();
          } catch (error) {
            console.error('Error enabling webcam:', error);
          }
        }, 300);
      }
      setTimeout(() => {
        try {
          console.log('🎤 Enabling mic...');
          enableMic();
        } catch (error) {
          console.error('Error enabling mic:', error);
        }
      }, 400);
    },
    onMeetingLeft: () => {
      console.log('👋 Meeting left - navigating back');
      setTimeout(() => {
        goBack();
      }, 100);
    },
    onError: (error) => {
      const errorMessage = error?.message || String(error);
      // Suppress VideoProcessor cleanup errors
      if (
        errorMessage &&
        (errorMessage.includes("Cannot read property 'VideoProcessor'") ||
          errorMessage.includes("VideoProcessor") ||
          errorMessage.includes("Cannot read property 'stop'"))
      ) {
        console.warn('⚠️ VideoSDK cleanup error (suppressed):', errorMessage);
        return;
      }
      console.error('Meeting error:', error);
    },
  });

  useEffect(() => {
    if (onLeaveRef) {
      onLeaveRef(leave);
    }
  }, [leave, onLeaveRef]);

  // Auto-join when component mounts - immediately
  useEffect(() => {
    if (!localParticipant) {
      const joinTimeout = setTimeout(() => {
        try {
          console.log('🚀 Joining meeting...');
          join();
        } catch (error) {
          console.error('❌ Error joining meeting:', error);
          // Retry after a short delay
          setTimeout(() => {
            try {
              join();
            } catch (retryError) {
              console.error('❌ Retry failed:', retryError);
            }
          }, 1000);
        }
      }, 500);

      return () => clearTimeout(joinTimeout);
    }
  }, [join, localParticipant]);

  return (
    <View style={{ flex: 1 }}>
      {localParticipant?.mode == Constants.modes.CONFERENCE ? (
        <SpeakerView callType={callType} />
      ) : localParticipant?.mode == Constants.modes.VIEWER ? (
        <ViewerView />
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#1c1c1c',
          }}
        >
          <ActivityIndicator size="large" color="#1178F8" />
          <Text size={16} style={styles.loadingText}>
            Joining meeting...
          </Text>
          <TouchableOpacity
            style={{
              marginTop: 16,
              backgroundColor: '#1178F8',
              paddingHorizontal: 22,
              padding: 12,
              borderRadius: 8,
            }}
            onPress={() => {
              join();
            }}
          >
            <Text style={{ color: 'white', fontSize: 16 }}>Join Now</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// Responsible for Speaker side view
function SpeakerView({ callType }: { callType: string }) {
  const { meetingId, participants, localParticipant, enableWebcam } = useMeeting({});

  // For getting speaker participant, we will filter out `CONFERENCE` mode participant
  const speakers = useMemo(() => {
    const speakerParticipants = [...participants.values()].filter(
      (participant) => {
        return participant.mode == Constants.modes.CONFERENCE;
      }
    );
    return speakerParticipants;
  }, [participants]);

  // Combine local and remote participants
  const allParticipants = useMemo(() => {
    const remoteParticipants = speakers.filter(p => p.id !== localParticipant?.id);
    return remoteParticipants;
  }, [speakers, localParticipant]);

  // Force enable webcam if it's not on and it's a video call
  useEffect(() => {
    if (localParticipant && callType === 'video' && !localParticipant.webcamOn) {
      const enableTimeout = setTimeout(() => {
        try {
          console.log('📷 Force enabling webcam...');
          enableWebcam();
        } catch (error) {
          console.error('Error force enabling webcam:', error);
        }
      }, 1000);
      return () => clearTimeout(enableTimeout);
    }
  }, [localParticipant, callType, enableWebcam]);

  return (
    <SafeAreaView style={{ backgroundColor: '#1c1c1c', flex: 1 }}>
      {/* Render Header for copy meetingId and leave meeting*/}
      <HeaderView />

      {/* Show local participant video immediately - ALWAYS show for video calls */}
      {localParticipant && callType === 'video' && (
        <View style={styles.localVideoContainer}>
          <LocalParticipantView participantId={localParticipant.id} />
        </View>
      )}

      {/* Render Remote Participant List */}
      {allParticipants.length > 0 ? (
        <FlatList
          data={allParticipants}
          renderItem={({ item }) => {
            return <ParticipantView participantId={item.id} callType={callType} />;
          }}
          keyExtractor={(item) => item.id}
          style={{ flex: 1 }}
        />
      ) : (
        <View style={styles.waitingContainer}>
          <Text size={16} style={styles.waitingText}>
            Waiting for other participant...
          </Text>
        </View>
      )}

      {/* Render Controls */}
      <Controls callType={callType} />
    </SafeAreaView>
  );
}

// Local Participant View - Shows immediately
function LocalParticipantView({ participantId }: { participantId: string }) {
  const { webcamStream, webcamOn, displayName, micOn } = useParticipant(participantId);

  const streamURL = useMemo(() => {
    if (webcamStream?.track) {
      try {
        const mediaStream = new MediaStream([webcamStream.track]);
        return mediaStream.toURL();
      } catch (error) {
        console.warn('Error creating local stream URL:', error);
        return null;
      }
    }
    return null;
  }, [webcamStream]);

  console.log('Local participant - webcamOn:', webcamOn, 'streamURL:', streamURL ? 'exists' : 'null');

  return (
    <View style={styles.localParticipantCard}>
      {streamURL ? (
        <RTCView
          streamURL={streamURL}
          objectFit={'cover'}
          style={styles.localVideo}
          mirror={true}
          zOrder={0}
        />
      ) : (
        <View style={styles.localParticipantPlaceholder}>
          <View style={styles.smallAvatar}>
            <Text size={18} weight="bold" style={styles.avatarText}>
              {displayName?.charAt(0)?.toUpperCase() || 'Y'}
            </Text>
          </View>
          {!webcamOn && (
            <Text size={10} style={styles.loadingText}>
              Starting camera...
            </Text>
          )}
        </View>
      )}
      <View style={styles.localParticipantInfo}>
        <Text size={10} style={styles.localParticipantInfoText}>
          You {!micOn && '🔇'} {!webcamOn && '📷'}
        </Text>
      </View>
    </View>
  );
}

// Responsible for managing participant video stream (Remote)
function ParticipantView({
  participantId,
  callType,
}: {
  participantId: string;
  callType: string;
}) {
  const { webcamStream, webcamOn, displayName, micOn } = useParticipant(participantId);

  const streamURL = useMemo(() => {
    if (webcamOn && webcamStream?.track) {
      try {
        return new MediaStream([webcamStream.track]).toURL();
      } catch (error) {
        console.warn('Error creating remote stream URL:', error);
        return null;
      }
    }
    return null;
  }, [webcamOn, webcamStream]);

  return streamURL ? (
    <View style={styles.participantContainer}>
      <RTCView
        streamURL={streamURL}
        objectFit={'cover'}
        style={styles.participantVideo}
        mirror={false}
        zOrder={0}
      />
      <View style={styles.participantInfo}>
        <Text size={12} style={styles.participantInfoText}>
          {displayName || 'User'} {!micOn && '🔇'}
        </Text>
      </View>
    </View>
  ) : (
    <View style={styles.participantPlaceholder}>
      <View style={styles.avatar}>
        <Text size={24} weight="bold" style={styles.avatarText}>
          {displayName?.charAt(0)?.toUpperCase() || 'U'}
        </Text>
      </View>
      <Text size={14} style={styles.participantNameText}>
        {displayName || 'User'} {!micOn && '🔇'}
      </Text>
    </View>
  );
}

// Responsible for managing meeting controls
function Controls({ callType }: { callType: string }) {
  const { toggleWebcam, toggleMic, leave, localMicOn, localWebcamOn } = useMeeting({
    onMeetingLeft: () => {
      console.log('👋 Meeting left from controls');
      goBack();
    },
    onError: (error) => {
      const errorMessage = error?.message || String(error);
      // Suppress VideoProcessor cleanup errors
      if (
        errorMessage &&
        (errorMessage.includes("Cannot read property 'VideoProcessor'") ||
          errorMessage.includes("VideoProcessor") ||
          errorMessage.includes("Cannot read property 'stop'"))
      ) {
        console.warn('⚠️ VideoSDK cleanup error (suppressed):', errorMessage);
        return;
      }
      console.error('Meeting error:', error);
    },
  });

  const handleToggleMic = () => {
    try {
      console.log('🎤 Toggling mic...');
      toggleMic();
    } catch (error) {
      console.error('Error toggling mic:', error);
      Alert.alert('Error', 'Failed to toggle microphone');
    }
  };

  const handleToggleWebcam = () => {
    try {
      console.log('📷 Toggling webcam...');
      toggleWebcam();
    } catch (error) {
      console.error('Error toggling webcam:', error);
      Alert.alert('Error', 'Failed to toggle camera');
    }
  };

  const handleLeave = async () => {
    try {
      console.log('👋 Leaving meeting from controls...');
      // Navigate first, then leave to avoid cleanup errors
      setTimeout(() => {
        goBack();
      }, 100);
      // Leave after navigation starts
      setTimeout(() => {
        try {
          leave();
        } catch (error) {
          // Suppress cleanup errors
          const errorMessage = error?.message || String(error);
          if (
            !errorMessage ||
            (!errorMessage.includes("VideoProcessor") &&
              !errorMessage.includes("Cannot read property 'stop'"))
          ) {
            console.error('Error leaving meeting:', error);
          }
        }
      }, 200);
    } catch (error) {
      console.error('Error in handleLeave:', error);
      goBack();
    }
  };

  return (
    <View style={styles.controls}>
      {callType === 'video' && (
        <TouchableOpacity
          style={[
            styles.controlButton,
            localWebcamOn ? styles.controlButtonActive : styles.controlButtonInactive,
          ]}
          onPress={handleToggleWebcam}
          activeOpacity={0.7}
          disabled={false}
        >
          <Image
            source={images.icons.camera}
            style={styles.controlIcon}
            resizeMode="contain"
          />
          <Text size={10} style={styles.controlLabel}>
            {localWebcamOn ? 'Cam On' : 'Cam Off'}
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[
          styles.controlButton,
          localMicOn ? styles.controlButtonActive : styles.controlButtonInactive,
        ]}
        onPress={handleToggleMic}
        activeOpacity={0.7}
        disabled={false}
      >
        <Image
          source={images.icons.sound}
          style={styles.controlIcon}
          resizeMode="contain"
        />
        <Text size={10} style={styles.controlLabel}>
          {localMicOn ? 'Mic On' : 'Mic Off'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.controlButton, styles.leaveButton]}
        onPress={handleLeave}
        activeOpacity={0.7}
        disabled={false}
      >
        <Image
          source={images.icons.cross}
          style={styles.controlIcon}
          resizeMode="contain"
        />
        <Text size={10} style={styles.controlLabel}>
          End Call
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function HeaderView() {
  const { meetingId, leave } = useMeeting({
    onMeetingLeft: () => {
      console.log('👋 Meeting left from header');
      goBack();
    },
    onError: (error) => {
      const errorMessage = error?.message || String(error);
      // Suppress VideoProcessor cleanup errors
      if (
        errorMessage &&
        (errorMessage.includes("Cannot read property 'VideoProcessor'") ||
          errorMessage.includes("VideoProcessor") ||
          errorMessage.includes("Cannot read property 'stop'"))
      ) {
        console.warn('⚠️ VideoSDK cleanup error (suppressed):', errorMessage);
        return;
      }
      console.error('Meeting error:', error);
    },
  });
  
  const handleLeave = async () => {
    try {
      console.log('👋 Leaving meeting from header...');
      // Navigate first, then leave to avoid cleanup errors
      setTimeout(() => {
        goBack();
      }, 100);
      // Leave after navigation starts
      setTimeout(() => {
        try {
          leave();
        } catch (error) {
          // Suppress cleanup errors
          const errorMessage = error?.message || String(error);
          if (
            !errorMessage ||
            (!errorMessage.includes("VideoProcessor") &&
              !errorMessage.includes("Cannot read property 'stop'"))
          ) {
            console.error('Error leaving meeting:', error);
          }
        }
      }, 200);
    } catch (error) {
      console.error('Error in handleLeave:', error);
      goBack();
    }
  };

  return (
    <View style={styles.header}>
      <Text size={14} weight="bold" style={styles.meetingIdText}>
        {meetingId?.substring(0, 12)}...
      </Text>
      <TouchableOpacity
        style={styles.copyButton}
        onPress={() => {
          Clipboard.setString(meetingId);
          Alert.alert('Success', 'Meeting ID copied');
        }}
        activeOpacity={0.7}
      >
        <Text size={12} style={styles.copyButtonText}>
          Copy
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.leaveHeaderButton]}
        onPress={handleLeave}
        activeOpacity={0.7}
      >
        <Text size={12} style={styles.leaveHeaderText}>
          Leave
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// Responsible for Viewer side view
function ViewerView() {
  const { hlsState, hlsUrls } = useMeeting({});

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1c1c1c' }}>
      {hlsState == 'HLS_PLAYABLE' ? (
        <>
          <HeaderView />
          <View style={styles.videoPlayerContainer}>
            <Text size={16} style={styles.loadingText}>
              HLS Player would go here
            </Text>
            <Text size={14} style={styles.loadingText}>
              {hlsUrls?.playbackHlsUrl}
            </Text>
          </View>
        </>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text size={16} style={styles.loadingText}>
            HLS is not started yet or is stopped
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1c',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    marginTop: 12,
    marginHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3a',
  },
  meetingIdText: {
    color: '#fff',
    flex: 1,
  },
  copyButton: {
    backgroundColor: '#1178F8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginHorizontal: 8,
  },
  copyButtonText: {
    color: '#fff',
  },
  leaveHeaderButton: {
    backgroundColor: '#FF0000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  leaveHeaderText: {
    color: '#fff',
  },
  localVideoContainer: {
    position: 'absolute',
    top: 60,
    right: 16,
    width: 120,
    height: 160,
    zIndex: 10,
  },
  localParticipantCard: {
    width: 120,
    height: 160,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  localVideo: {
    width: '100%',
    height: '100%',
  },
  localParticipantPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  smallAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1178F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  localParticipantInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 4,
  },
  localParticipantInfoText: {
    color: '#fff',
  },
  participantContainer: {
    height: 300,
    marginVertical: 8,
    marginHorizontal: 8,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#2a2a2a',
  },
  participantVideo: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  participantPlaceholder: {
    height: 300,
    marginVertical: 8,
    marginHorizontal: 8,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  participantInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 8,
  },
  participantInfoText: {
    color: '#fff',
  },
  participantNameText: {
    color: '#fff',
    marginTop: 12,
  },
  waitingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1178F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#fff',
  },
  controls: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#2a2a2a',
    borderTopWidth: 1,
    borderTopColor: '#3a3a3a',
  },
  controlButton: {
    width: widthPixel(70),
    height: heightPixel(70),
    borderRadius: widthPixel(35),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4a4a4a',
  },
  controlButtonActive: {
    backgroundColor: '#1178F8',
  },
  controlButtonInactive: {
    backgroundColor: '#EF4444',
  },
  controlIcon: {
    width: widthPixel(28),
    height: heightPixel(28),
    tintColor: '#fff',
  },
  controlLabel: {
    color: '#fff',
    marginTop: 4,
  },
  leaveButton: {
    backgroundColor: '#EF4444',
  },
  videoPlayerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});

export default CallScreen;
