import { BlurView } from '@react-native-community/blur';
import React, { FC, useState, useEffect } from 'react';
import { Image, Modal, TouchableOpacity, View } from 'react-native';
import { images } from '../../../Assets/Images';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import Text from '../../Text';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import InputField from '../../InputField';
import Button from '../../Button';

interface ITextInputModal {
  visible: boolean;
  onClose: () => void;
  heading: string;
  initialValue?: string;
  onSave: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
}

export const TextInputModal: FC<ITextInputModal> = ({
  visible,
  onClose,
  heading,
  initialValue = '',
  onSave,
  multiline = false,
  placeholder = 'Enter text...',
}) => {
  const [textValue, setTextValue] = useState<string>(initialValue);

  // Update textValue when initialValue changes (when popup opens with new value)
  useEffect(() => {
    setTextValue(initialValue || '');
  }, [initialValue, visible]);

  const handleSave = () => {
    onSave(textValue);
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

          <View style={styles.inputContainer}>
            <InputField
              placeholder={placeholder}
              value={textValue}
              onChangeText={setTextValue}
              multiline={multiline}
              containerStyle={styles.inputFieldContainer}
              textInputContainerStyle={multiline ? styles.textarea : undefined}
              style={multiline ? styles.textareaText : undefined}
              returnKeyType="done"
            />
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

