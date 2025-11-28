import { BlurView } from '@react-native-community/blur';
import React, { FC, useState, useEffect, useCallback } from 'react';
import { Image, Modal, TouchableOpacity, View } from 'react-native';
import { images } from '../../../Assets/Images';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import Text from '../../Text';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import Button from '../../Button';
import CustomHeightSlider from './CustomHeightSlider';

interface IHeightSliderModal {
  visible: boolean;
  onClose: () => void;
  heading: string;
  initialValue?: number;
  onSave: (height: number) => void;
}

export const HeightSliderModal: FC<IHeightSliderModal> = ({
  visible,
  onClose,
  heading,
  initialValue = 4.1,
  onSave,
}) => {
  const [height, setHeight] = useState<number>(initialValue);

  // Update height when initialValue changes (when popup opens with new value)
  useEffect(() => {
    if (visible && typeof initialValue === 'number') {
      setHeight(initialValue);
    }
  }, [initialValue, visible]);

  const handleHeightChange = useCallback((newHeight: number) => {
    setHeight(newHeight);
  }, []);

  const handleSave = () => {
    onSave(height);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <LinearGradient colors={['#FFF', '#C3E8FF']} style={styles.dialogContainer}>
          <View style={styles.firstContainer}>
            {heading && (
              <View style={styles.textStyle}>
                <Text
                  size={26}
                  weight="medium"
                  family="JosefinSans">
                  {heading}
                </Text>
              </View>
            )}
            <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
              <Image
                source={images.icons.cross}
                style={{ width: widthPixel(12), height: heightPixel(12) }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.sliderContainer}>
            <CustomHeightSlider height={height} setHeight={handleHeightChange} />
          </View>

          <View style={styles.buttonContainer}>
            <Button
              text="Done"
              onPress={handleSave}
              style={styles.doneButton}
              rightIcon={false}
            />
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
};

