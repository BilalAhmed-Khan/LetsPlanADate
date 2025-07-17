import React, {FC, useState} from 'react';
import {
  Image,
  Modal,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {IReasonBox} from '../../../Interfaces';
import {images} from '../../../Assets/Images';
import {heightPixel, vh, vw, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';
import Text from '../../Text';
import InputField from '../../InputField';
import Button from '../../Button';
import {styles} from './styles';
import Row from '../../Row';

export const ReasonBox: FC<IReasonBox> = ({
  visible,
  onClose,
  heading,
  subheading,
  onPress,
    }) => {
  const [reason, setReason] = useState('');
  const [file, setFile] = useState<any>(null);

  const handleFilePick = () => {};

      const handleSubmit = () => {
      onPress();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <View style={styles.dialogContainer}>
          <View style={styles.headerRow}>
            <View
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: widthPixel(20),
              }}>
              {heading && (
                <Text
                  size={26}
                  weight="regular"
                  family="JosefinSans"
                  style={styles.title}>
                  {heading}
                </Text>
              )}
            </View>
            <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
              <Image
                source={images.icons.cross}
                style={{
                  width: widthPixel(15),
                  height: heightPixel(15),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
          </View>
          {subheading && (
            <Text
              size={16}
              weight="bold"
              family="JosefinSans"
              style={styles.label}>
              {subheading}
            </Text>
          )}

          <InputField
            label="Report Reason"
            required
            multiline
            placeholder="Write here"
            value={reason}
            onChangeText={setReason}
            containerStyle={styles.inputContainer}
            textInputContainerStyle={styles.textarea}
            style={styles.textareaText}
            returnKeyType="default"
          />
          <TouchableWithoutFeedback onPress={handleFilePick}>
            <View style={styles.uploadBox}>
              <Image source={images.icons.upload} style={styles.uploadIcon} />
              <Text style={styles.uploadText} size={15} family="JosefinSans">
                Upload Files (PDF, Docx, JPG)
              </Text>
            </View>
          </TouchableWithoutFeedback>
          <Button
          rightIcon
            text="Submit"
            onPress={handleSubmit}
            size={18}
            weight="bold"
            style={{
              width: widthPixel(140),
              alignSelf: 'center',
              marginTop: heightPixel(10),
              borderRadius: heightPixel(44 / 2),
              height:heightPixel(44),
            }}
          />
        </View>
      </View>
    </Modal>
  );
};
