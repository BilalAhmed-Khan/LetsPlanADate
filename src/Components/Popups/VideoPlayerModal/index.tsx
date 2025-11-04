import React, { useState, useEffect } from 'react';
import { Modal, View, TouchableOpacity, Image, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import Video from 'react-native-video';
import { BlurView } from '@react-native-community/blur';
import { images } from '../../../Assets/Images';
import { colors } from '../../../Utils/color';
import { heightPixel, widthPixel } from '../../../Utils/helpers';
import { styles } from './styles';

interface IVideoPlayerModal {
  visible: boolean;
  videoUri: string | null;
  onClose: () => void;
  style?: StyleProp<ViewStyle>;
}

const VideoPlayerModal: React.FC<IVideoPlayerModal> = ({
  visible,
  videoUri,
  onClose,
  style,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Reset pause state when video URI changes
  useEffect(() => {
    if (videoUri && visible) {
      setIsPaused(false);
      setIsLoading(true);
      setHasError(false);
    }
  }, [videoUri, visible]);

  const handleLoadStart = () => {
    setIsLoading(true);
    setHasError(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const handleClose = () => {
    // Pause video when closing
    setIsPaused(true);
    setIsLoading(true);
    setHasError(false);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={handleClose}>
      <BlurView
        style={styles.absoluteStyle}
        blurType="dark"
        blurAmount={10}
        reducedTransparencyFallbackColor="rgba(0, 0, 0, 0.8)"
      />
      <View style={[styles.modalContainer, style]}>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <Image
            source={images.icons.cross}
            style={styles.closeIcon}
          />
        </TouchableOpacity>
        
        {videoUri && (
          <View style={styles.videoContainer}>
            {isLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.orange} />
              </View>
            )}
            {hasError && (
              <View style={styles.errorContainer}>
                <Image
                  source={images.icons.video}
                  style={styles.errorIcon}
                />
              </View>
            )}
            <Video
              source={{ uri: videoUri }}
              style={styles.video}
              controls={true}
              resizeMode="contain"
              paused={!visible || isPaused} // Pause when modal is not visible or when closing
              onLoadStart={handleLoadStart}
              onLoad={handleLoad}
              onError={handleError}
              onPlay={() => setIsPaused(false)}
            />
          </View>
        )}
      </View>
    </Modal>
  );
};

export default VideoPlayerModal;

