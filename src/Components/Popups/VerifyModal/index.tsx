import React, { FC, useState } from 'react';
import {
  Image,
  Modal,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { IVerifyModal } from '../../../Interfaces';
import { images } from '../../../Assets/Images';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import { colors } from '../../../Utils/color';
import Text from '../../Text';
import InputField from '../../InputField';
import Button from '../../Button';
import Row from '../../Row';
import { styles } from './styles';
import { AddMore } from '../../AddMore';

export const VerifyModal: FC<IVerifyModal> = ({
  visible,
  onClose,
  heading,
  subheading,
  onPress,
}) => {
  const [file, setFile] = useState<any>(null);
  const [selfie, setSelfie] = useState<any>(null);

  const handleFilePick = () => { };
  const handleSelfiePick = () => { };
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
              }}>
              <Text
                size={24}
                weight="regular"
                family="JosefinSans"
                style={styles.title}>
                Verify
              </Text>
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

          <Text
            size={15}
            weight="regular"
            family="PlusJakartaSans"
            style={styles.label}>
            {subheading}
          </Text>

          <TouchableOpacity onPress={handleFilePick} style={styles.uploadBtn}>
            <Row style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Image source={images.icons.upload} style={styles.uploadIcon} />
              <Text style={styles.uploadBtnText} size={16} family="JosefinSans">
                Upload Your File
              </Text>
            </Row>
          </TouchableOpacity>

          <Text
            style={styles.and}>
            And
          </Text>

          <TouchableOpacity onPress={handleSelfiePick} style={styles.uploadBtn}>
            <Row style={{ alignItems: 'center', justifyContent: 'center' }}>
              <View style={styles.addmore}>
                <Image source={images.icons.black} style={styles.addicon} />
              </View>
              <Text style={styles.uploadBtnText} size={16} family="JosefinSans">
                Add Selfie
              </Text>
            </Row>
          </TouchableOpacity>

          <Button
            text="Submit"
            onPress={handleSubmit}
            size={18}
            weight="bold"
            style={styles.submitBtn}
            rightIcon
          />
        </View>
      </View>
    </Modal>
  );
};
