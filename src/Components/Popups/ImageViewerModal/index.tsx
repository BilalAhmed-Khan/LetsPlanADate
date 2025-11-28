import React, { useState, useEffect } from 'react';
import { Modal, View, TouchableOpacity, Image, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { images } from '../../../Assets/Images';
import { colors } from '../../../Utils/color';
import { heightPixel, widthPixel } from '../../../Utils/helpers';
import { styles } from './styles';

interface IImageViewerModal {
  visible: boolean;
  imageUri: string | null;
  onClose: () => void;
  style?: StyleProp<ViewStyle>;
}

const ImageViewerModal: React.FC<IImageViewerModal> = ({
  visible,
  imageUri,
  onClose,
  style,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Reset loading state when image URI changes
  useEffect(() => {
    if (imageUri && visible) {
      setIsLoading(true);
      setHasError(false);
    }
  }, [imageUri, visible]);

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
    setIsLoading(true);
    setHasError(false);
    onClose();
  };

  // Normalize image source
  const getImageSource = () => {
    if (!imageUri) return null;
    
    if (typeof imageUri === 'string') {
      return { uri: imageUri.trim() };
    }
    
    if (typeof imageUri === 'object' && imageUri !== null) {
      const uri = (imageUri as any)?.uri || (imageUri as any)?.path || (imageUri as any)?.url;
      if (uri && typeof uri === 'string') {
        return { uri: uri.trim() };
      }
    }
    
    return null;
  };

  const imageSource = getImageSource();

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
        
        {imageSource && (
          <View style={styles.imageContainer}>
            {isLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.orange} />
              </View>
            )}
            {hasError && (
              <View style={styles.errorContainer}>
                <Image
                  source={images.icons.man2}
                  style={styles.errorIcon}
                />
              </View>
            )}
            <Image
              source={imageSource}
              style={styles.image}
              resizeMode="contain"
              onLoadStart={handleLoadStart}
              onLoad={handleLoad}
              onError={handleError}
            />
          </View>
        )}
      </View>
    </Modal>
  );
};

export default ImageViewerModal;
