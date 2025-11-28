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
  TextInput,
  Clipboard,
} from 'react-native';
import {useRoute, useFocusEffect, useNavigation} from '@react-navigation/native';
import {
  MeetingProvider,
  useMeeting,
  useParticipant,
  Constants,
  RTCView,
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

  const [meetingId, setMeetingId] = useState(routeMeetingId || '');
  const [token, setToken] = useState('');
  const [participantName, setParticipantName] = useState(
    routeParticipantName || name || 'Guest',
  );
  const [mode, setMode] = useState(Constants.modes.CONFERENCE);
  const [loading, setLoading] = useState(false);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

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

  // Auto-join when meetingId is provided via route params
  useEffect(() => {
    const autoJoinIfMeetingIdProvided = async () => {
      if (routeMeetingId && !token && permissionsGranted) {
        console.log('🔄 Auto-joining meeting:', routeMeetingId);

        try {
          setLoading(true);
          setMeetingId(routeMeetingId);

          await new Promise(resolve => setTimeout(resolve, 500));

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

          setToken(authToken);
          setLoading(false);
          console.log('✅ Auto-joined meeting:', routeMeetingId);
        } catch (error) {
          console.error('Error auto-joining meeting:', error);
          Alert.alert('Error', 'Failed to join meeting');
          setLoading(false);
        }
      }
    };

    if (permissionsGranted && routeMeetingId && !token) {
      const timer = setTimeout(() => {
        autoJoinIfMeetingIdProvided();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [permissionsGranted, routeMeetingId, token]);

  const getMeetingAndToken = async () => {
    try {
      setLoading(true);

      const hasPermissions = await checkPermissions();
      if (!hasPermissions) {
        const granted = await requestAllPermissions();
        if (!granted) {
          setLoading(false);
          return;
        }
      } else if (!permissionsGranted) {
        setPermissionsGranted(true);
      }

      await new Promise(resolve => setTimeout(resolve, 500));

      const authToken = getToken();
      const newMeetingId = await createMeeting({token: authToken});

      console.log('✅ Meeting created:', newMeetingId);

      setToken(authToken);
      setMeetingId(newMeetingId);
      setLoading(false);
    } catch (error) {
      console.error('Error creating meeting:', error);
      Alert.alert('Error', 'Failed to create meeting');
      setLoading(false);
    }
  };

  const handleJoinMeeting = async () => {
    if (!meetingId) {
      Alert.alert('Error', 'Please enter a Meeting ID');
      return;
    }

    try {
      setLoading(true);

      const hasPermissions = await checkPermissions();
      if (!hasPermissions) {
        const granted = await requestAllPermissions();
        if (!granted) {
          setLoading(false);
          return;
        }
      } else if (!permissionsGranted) {
        setPermissionsGranted(true);
      }

      await new Promise(resolve => setTimeout(resolve, 500));

      const authToken = getToken();
      const isValid = await validateMeeting({meetingId, token: authToken});

      if (!isValid) {
        Alert.alert('Error', 'Meeting ID is not valid');
        setLoading(false);
        return;
      }

      setToken(authToken);
      setLoading(false);
      console.log('✅ Joining meeting:', meetingId);
    } catch (error) {
      console.error('Error joining meeting:', error);
      Alert.alert('Error', 'Failed to join meeting');
      setLoading(false);
    }
  };

  const [shouldRenderProvider, setShouldRenderProvider] = useState(true);
  const navigation = useNavigation();
  const meetingLeaveRef = useRef<(() => void) | null>(null);

  useFocusEffect(
    React.useCallback(() => {
      const unsubscribe = navigation.addListener('beforeRemove', (e) => {
        e.preventDefault();
        
        if (meetingLeaveRef.current && token && meetingId) {
          console.log('🔙 Back button pressed - leaving meeting first');
          try {
            meetingLeaveRef.current();
            setTimeout(() => {
              navigation.dispatch(e.data.action);
            }, 200);
          } catch (error) {
            console.warn('⚠️ Error leaving meeting on back press:', error);
            navigation.dispatch(e.data.action);
          }
        } else {
          navigation.dispatch(e.data.action);
        }
      });

      return () => {
        unsubscribe();
        setShouldRenderProvider(false);
      };
    }, [navigation, token, meetingId]),
  );

  if (!permissionsGranted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.joinContainer}>
          <ActivityIndicator size="large" color="#1178F8" />
          <Text size={16} style={styles.loadingText}>
            Requesting permissions...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return token && meetingId && shouldRenderProvider ? (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <MeetingProvider
        config={{
          meetingId,
          micEnabled: true,
          webcamEnabled: callType === 'video',
          name: participantName,
          mode: mode,
        }}
        token={token}>
        <MeetingView 
          callType={callType} 
          onLeaveRef={(leaveFn) => {
            meetingLeaveRef.current = leaveFn;
          }}
        />
      </MeetingProvider>
    </SafeAreaView>
  ) : shouldRenderProvider ? (
    <JoinScreen
      meetingId={meetingId}
      setMeetingId={setMeetingId}
      getMeetingAndToken={getMeetingAndToken}
      handleJoinMeeting={handleJoinMeeting}
      loading={loading}
      callType={callType}
      name={name}
      image={image}
    />
  ) : null;
};

// Join Screen Component
function JoinScreen({
  meetingId,
  setMeetingId,
  getMeetingAndToken,
  handleJoinMeeting,
  loading,
  callType,
  name,
  image,
}: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.joinContainer}>
        <Text size={32} weight="bold" style={styles.heading}>
          VideoSDK {callType === 'video' ? 'Video' : 'Audio'} Call
        </Text>

        <Text size={16} style={styles.label}>
          Meeting ID
        </Text>
        <TextInput
          style={styles.input}
          value={meetingId}
          onChangeText={setMeetingId}
          placeholder="Enter meeting ID or create new"
          placeholderTextColor="#9CA3AF"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1178F8" />
            <Text size={14} style={styles.loadingText}>
              Setting up meeting...
            </Text>
          </View>
        ) : (
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={getMeetingAndToken}
              disabled={loading}>
              <Text size={16} weight="bold" style={styles.buttonText}>
                Create Meeting
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.joinButton,
                !meetingId && styles.buttonDisabled,
              ]}
              onPress={handleJoinMeeting}
              disabled={loading || !meetingId}>
              <Text size={16} weight="bold" style={styles.buttonText}>
                Join Meeting
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.backButton]}
              onPress={goBack}>
              <Text size={16} weight="bold" style={styles.buttonText}>
                Go Back
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

// Meeting View Component
function MeetingView({
  callType,
  onLeaveRef,
}: {
  callType: string;
  onLeaveRef?: (leaveFn: () => void) => void;
}) {
  const [joined, setJoined] = useState(false);
  const [joinAttempted, setJoinAttempted] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const leaveRef = useRef<(() => void) | null>(null);

  const {
    join,
    leave,
    toggleMic,
    toggleWebcam,
    changeCam,
    meetingId,
    localMicOn,
    localWebcamOn,
    localParticipant,
    participants,
  } = useMeeting({
    onMeetingJoined: () => {
      console.log('✅ Meeting joined successfully');
      setJoined(true);
    },
    onMeetingLeft: () => {
      console.log('👋 onMeetingLeft callback triggered');
      setJoined(false);
      setIsLeaving(false);
      setTimeout(() => {
        goBack();
      }, 100);
    },
    onParticipantJoined: participant => {
      console.log('👤 Participant joined:', participant.id);
    },
    onError: error => {
      const errorMessage = error?.message || String(error);
      console.error('❌ Meeting error:', error);

      if (
        errorMessage &&
        (errorMessage.includes("Cannot read property 'stop'") ||
          errorMessage.includes("Cannot read property 'VideoProcessor'") ||
          errorMessage.includes('VideoProcessor'))
      ) {
        console.warn('⚠️ VideoSDK cleanup error (suppressed):', errorMessage);
        return;
      }

      if (
        !joinAttempted &&
        errorMessage &&
        errorMessage.includes('init-config')
      ) {
        console.log('🔄 Retrying join after init-config error...');
        setTimeout(() => {
          try {
            join();
            setJoinAttempted(true);
          } catch (retryError) {
            console.error('❌ Retry failed:', retryError);
          }
        }, 1000);
      }
    },
  });

  useEffect(() => {
    leaveRef.current = leave;
    if (onLeaveRef) {
      onLeaveRef(leave);
    }
  }, [leave, onLeaveRef]);

  useEffect(() => {
    const joinTimeout = setTimeout(() => {
      try {
        console.log('🚀 Attempting to join meeting...');
        join();
        setJoinAttempted(true);
      } catch (error) {
        console.error('❌ Error joining meeting:', error);
        setTimeout(() => {
          try {
            console.log('🔄 Retrying join...');
            join();
            setJoinAttempted(true);
          } catch (retryError) {
            console.error('❌ Retry failed:', retryError);
          }
        }, 800);
      }
    }, 800);

    return () => {
      clearTimeout(joinTimeout);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (leaveRef.current && !isLeaving) {
        console.log('🧹 Cleaning up: Leaving meeting on unmount');
        setIsLeaving(true);
        try {
          leaveRef.current();
        } catch (error) {
          console.warn('⚠️ Error during cleanup leave:', error);
        }
      }
    };
  }, [isLeaving]);

  const handleLeave = () => {
    console.log('🔴 handleLeave called');
    if (isLeaving) {
      console.log('⚠️ Already leaving, ignoring duplicate call');
      return;
    }
    setIsLeaving(true);
    try {
      leave();
    } catch (error) {
      console.error('❌ Error leaving meeting:', error);
      setIsLeaving(false);
      setTimeout(() => {
        goBack();
      }, 100);
    }
  };

  const participantsArray = useMemo(() => {
    const allParticipants = [...participants.values()];
    const remoteParticipants = allParticipants.filter(
      participant => participant.id !== localParticipant?.id,
    );
    return remoteParticipants.slice(0, 1);
  }, [participants, localParticipant]);

  return (
    <View style={styles.meetingContainer}>
      {/* Header with Meeting ID */}
      <View style={styles.header}>
        <Text size={18} weight="bold" style={styles.meetingIdText}>
          Meeting ID: {meetingId}
        </Text>
        <TouchableOpacity
          style={styles.copyButton}
          onPress={() => {
            Clipboard.setString(meetingId);
            Alert.alert('Success', 'Meeting ID copied to clipboard');
          }}>
          <Text size={12} weight="bold" style={styles.copyButtonText}>
            Copy ID
          </Text>
        </TouchableOpacity>
      </View>

      {/* Video Container */}
      <View style={styles.videoContainer}>
        {localParticipant ? (
          <>
            {/* Remote Participant - Main view */}
            {participantsArray.length > 0 ? (
              <View style={styles.remoteVideoContainer}>
                <RemoteParticipantView
                  participantId={participantsArray[0].id}
                />
              </View>
            ) : (
              <View style={styles.waitingForOtherContainer}>
                <View style={styles.avatar}>
                  <Text size={36} weight="bold" style={styles.avatarText}>
                    ?
                  </Text>
                </View>
                <Text size={16} style={styles.waitingText}>
                  Waiting for other participant...
                </Text>
              </View>
            )}

            {/* Local Participant Video - Small floating view */}
            {callType === 'video' && (
              <View style={styles.localParticipantsContainer}>
                <LocalParticipantView participantId={localParticipant.id} />
              </View>
            )}

            {/* Connection Status Badge */}
            {!joined && (
              <View style={styles.connectingBadge}>
                <ActivityIndicator
                  size="small"
                  color="#fff"
                  style={styles.connectingSpinner}
                />
                <Text size={14} weight="semibold" style={styles.connectingBadgeText}>
                  Connecting...
                </Text>
              </View>
            )}
          </>
        ) : (
          <View style={styles.waitingContainer}>
            <ActivityIndicator size="large" color="#1178F8" />
            <Text size={16} style={styles.waitingText}>
              Starting camera...
            </Text>
          </View>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[
            styles.controlButton,
            localMicOn
              ? styles.controlButtonActive
              : styles.controlButtonInactive,
          ]}
          onPress={() => toggleMic()}>
          <Image
            source={images.icons.sound}
            style={styles.controlButtonImage}
            resizeMode="contain"
          />
          <Text size={10} weight="semibold" style={styles.controlLabel}>
            {localMicOn ? 'Mic On' : 'Mic Off'}
          </Text>
        </TouchableOpacity>

        {callType === 'video' && (
          <>
            <TouchableOpacity
              style={[
                styles.controlButton,
                localWebcamOn
                  ? styles.controlButtonActive
                  : styles.controlButtonInactive,
              ]}
              onPress={() => toggleWebcam()}>
              <Image
                source={images.icons.camera}
                style={styles.controlButtonImage}
                resizeMode="contain"
              />
              <Text size={10} weight="semibold" style={styles.controlLabel}>
                {localWebcamOn ? 'Camera On' : 'Camera Off'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.controlButton, styles.switchCameraButton]}
              onPress={() => {
                try {
                  changeCam();
                  console.log('📷 Camera switched');
                } catch (error) {
                  console.error('❌ Error switching camera:', error);
                }
              }}>
              <Image
                source={images.icons.camera}
                style={[styles.controlButtonImage, {transform: [{scaleX: -1}]}]}
                resizeMode="contain"
              />
              <Text size={10} weight="semibold" style={styles.controlLabel}>
                Switch
              </Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity
          style={[styles.controlButton, styles.leaveButton]}
          onPress={handleLeave}>
          <Image
            source={images.icons.cross}
            style={styles.controlButtonImage}
            resizeMode="contain"
          />
          <Text size={10} weight="semibold" style={styles.leaveButtonText}>
            End Call
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Local Participant View Component
function LocalParticipantView({participantId}: {participantId: string}) {
  const {webcamStream, webcamOn, displayName, micOn} =
    useParticipant(participantId);

  return (
    <View style={styles.localParticipantCard}>
      {webcamOn && webcamStream ? (
        <RTCView
          streamURL={new MediaStream([webcamStream.track]).toURL()}
          objectFit={'cover'}
          style={styles.localParticipantVideo}
          mirror={true}
          zOrder={0}
        />
      ) : (
        <View style={styles.participantPlaceholder}>
          <View style={styles.avatar}>
            <Text size={18} weight="bold" style={styles.avatarText}>
              {displayName?.charAt(0)?.toUpperCase() || 'Y'}
            </Text>
          </View>
          <Text size={12} weight="semibold" style={styles.participantNameText}>
            {displayName || 'You'}
          </Text>
        </View>
      )}

      <View style={styles.participantInfo}>
        <Text size={10} weight="semibold" style={styles.participantInfoText}>
          You {!micOn && '🔇'}
        </Text>
      </View>
    </View>
  );
}

// Remote Participant View Component
function RemoteParticipantView({participantId}: {participantId: string}) {
  const {webcamStream, webcamOn, displayName, micOn} =
    useParticipant(participantId);

  return (
    <View style={styles.remoteParticipantCard}>
      {webcamOn && webcamStream ? (
        <RTCView
          streamURL={new MediaStream([webcamStream.track]).toURL()}
          objectFit={'cover'}
          style={styles.remoteParticipantVideo}
          mirror={false}
          zOrder={0}
        />
      ) : (
        <View style={styles.remoteParticipantPlaceholder}>
          <View style={styles.remoteAvatar}>
            <Text size={18} weight="bold" style={styles.remoteAvatarText}>
              {displayName?.charAt(0)?.toUpperCase() || 'U'}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.remoteParticipantInfo}>
        <Text size={12} weight="semibold" style={styles.remoteParticipantInfoText}>
          {displayName || 'User'} {!micOn && '🔇'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1c',
  },
  joinContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    color: '#fff',
    marginBottom: 40,
  },
  label: {
    color: '#fff',
    alignSelf: 'flex-start',
    marginBottom: 8,
    marginLeft: 5,
  },
  input: {
    width: '100%',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  buttonContainer: {
    width: '100%',
    gap: 12,
  },
  button: {
    backgroundColor: '#1178F8',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  joinButton: {
    backgroundColor: '#10B981',
  },
  backButton: {
    backgroundColor: '#6B7280',
  },
  buttonDisabled: {
    backgroundColor: '#4a4a4a',
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    color: '#fff',
    marginTop: 10,
  },
  meetingContainer: {
    flex: 1,
    backgroundColor: '#1c1c1c',
  },
  header: {
    padding: 16,
    paddingTop: 10,
    backgroundColor: '#2a2a2a',
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a3a',
    alignItems: 'center',
  },
  meetingIdText: {
    color: '#fff',
    marginBottom: 8,
  },
  copyButton: {
    backgroundColor: '#1178F8',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 5,
    marginTop: 5,
  },
  copyButtonText: {
    color: '#fff',
  },
  videoContainer: {
    flex: 1,
    backgroundColor: '#000',
    position: 'relative',
  },
  remoteVideoContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  remoteParticipantCard: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#1a1a1a',
    position: 'relative',
  },
  remoteParticipantVideo: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  localParticipantsContainer: {
    position: 'absolute',
    bottom: 120,
    left: 10,
    width: 100,
    height: 150,
  },
  localParticipantCard: {
    width: 100,
    height: 150,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  localParticipantVideo: {
    width: '100%',
    height: '100%',
  },
  remoteParticipantPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  remoteAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1178F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  remoteAvatarText: {
    color: '#fff',
  },
  remoteParticipantInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 4,
  },
  remoteParticipantInfoText: {
    color: '#fff',
  },
  waitingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waitingForOtherContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  waitingText: {
    color: '#fff',
    marginTop: 16,
  },
  participantPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
  },
  participantNameText: {
    color: '#fff',
    marginTop: 8,
  },
  participantInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 8,
  },
  participantInfoText: {
    color: '#fff',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 20,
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
  controlButtonImage: {
    width: widthPixel(28),
    height: heightPixel(28),
    tintColor: '#fff',
  },
  controlLabel: {
    color: '#fff',
    marginTop: 4,
  },
  switchCameraButton: {
    backgroundColor: '#6B7280',
  },
  leaveButton: {
    backgroundColor: '#EF4444',
  },
  leaveButtonText: {
    color: '#fff',
    marginTop: 4,
  },
  connectingBadge: {
    position: 'absolute',
    top: 20,
    left: '50%',
    marginLeft: -80,
    backgroundColor: 'rgba(17, 120, 248, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectingSpinner: {
    marginRight: 8,
  },
  connectingBadgeText: {
    color: '#fff',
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
});

export default CallScreen;
