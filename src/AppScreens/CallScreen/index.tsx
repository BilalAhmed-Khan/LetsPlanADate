import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { goBack } from '../../Utils/navigation';
import { images } from '../../Assets/Images';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import Text from '../../Components/Text';

const CallScreen = () => {
  const route = useRoute<any>();
  const { chatId, callType = 'video', name, image } = route.params || {};

  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [isCameraEnabled, setIsCameraEnabled] = useState(callType === 'video');

  const toggleMic = () => {
    setIsMicEnabled(!isMicEnabled);
    // TODO: Implement mic toggle
  };

  const toggleCamera = () => {
    if (callType === 'video') {
      setIsCameraEnabled(!isCameraEnabled);
      // TODO: Implement camera toggle
    }
  };

  const handleEndCall = () => {
    goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Remote video/audio view */}
      <View style={styles.remoteVideoContainer}>
        <View style={styles.remoteVideoPlaceholder}>
          <Image
            source={typeof image === 'string' && /^https?:\/\//.test(image) ? { uri: image } : images.icons.woman}
            style={styles.avatar}
          />
          <Text size={18} weight="semibold" style={styles.nameText}>
            {name || 'Calling...'}
          </Text>
          <Text size={14} style={styles.connectingText}>
            {callType === 'video' ? 'Video Call' : 'Audio Call'}
          </Text>
        </View>
      </View>

      {/* Control buttons */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity
          style={[styles.controlButton, !isMicEnabled && styles.controlButtonDisabled]}
          onPress={toggleMic}
        >
          <Image
            source={images.icons.sound}
            style={[styles.controlIcon, !isMicEnabled && styles.controlIconDisabled]}
          />
        </TouchableOpacity>

        {callType === 'video' && (
          <TouchableOpacity
            style={[styles.controlButton, !isCameraEnabled && styles.controlButtonDisabled]}
            onPress={toggleCamera}
          >
            <Image
              source={images.icons.camera}
              style={[styles.controlIcon, !isCameraEnabled && styles.controlIconDisabled]}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.controlButton, styles.endCallButton]}
          onPress={handleEndCall}
        >
          <Image
            source={images.icons.cross}
            style={styles.endCallIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  remoteVideoContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  remoteVideoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  avatar: {
    width: widthPixel(120),
    height: heightPixel(120),
    borderRadius: widthPixel(60),
    marginBottom: heightPixel(20),
  },
  nameText: {
    color: '#fff',
    marginBottom: heightPixel(20),
  },
  connectingText: {
    color: '#fff',
    marginTop: heightPixel(10),
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: heightPixel(40),
    paddingTop: heightPixel(20),
    gap: widthPixel(30),
  },
  controlButton: {
    width: widthPixel(60),
    height: heightPixel(60),
    borderRadius: widthPixel(30),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonDisabled: {
    backgroundColor: 'rgba(255, 0, 0, 0.5)',
  },
  controlIcon: {
    width: widthPixel(30),
    height: heightPixel(30),
    tintColor: '#fff',
  },
  controlIconDisabled: {
    tintColor: '#fff',
    opacity: 0.5,
  },
  endCallButton: {
    backgroundColor: '#ff4444',
  },
  endCallIcon: {
    width: widthPixel(30),
    height: heightPixel(30),
    tintColor: '#fff',
  },
});

export default CallScreen;
