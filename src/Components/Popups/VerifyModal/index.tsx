import React, {FC, useState} from 'react';
import {Image, Modal, TouchableOpacity, View} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import ImagePicker from 'react-native-image-crop-picker';
import {IVerifyModal} from '../../../Interfaces';
import {images} from '../../../Assets/Images';
import {heightPixel, vh, vw, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';
import Text from '../../Text';
import Button from '../../Button';
import Row from '../../Row';
import {styles} from './styles';
import {useVerifyProfileMutation} from '../../../Redux/Apis/User';
import {DialogBox} from '../DialogBox';
import {useTranslation} from 'react-i18next';

export const VerifyModal: FC<IVerifyModal> = ({
  visible,
  onClose,
  heading,
  subheading,
  onPress,
}) => {
  const {t} = useTranslation('profile');
  const [file, setFile] = useState<any>(null);
  const [selfie, setSelfie] = useState<any>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [verifyProfile, { isLoading }] = useVerifyProfileMutation();

  const handleFilePick = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 800,
        height: 800,
        cropping: true,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });
      const fileData = {
        uri: image.path,
        name: image.filename || `id_card_${Date.now()}.jpg`,
        type: image.mime || 'image/jpeg',
      };
      setFile(fileData);
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        console.log('Error picking file:', error);
        setErrorMessage(t('verifyProfile.errors.pickImage'));
        setShowErrorModal(true);
      }
    }
  };

  const handleSelfiePick = async () => {
    try {
      const image = await ImagePicker.openCamera({
        width: 800,
        height: 800,
        cropping: true,
        compressImageQuality: 0.8,
        cameraType: 'front',
      });
      const selfieData = {
        uri: image.path,
        name: image.filename || `selfie_${Date.now()}.jpg`,
        type: image.mime || 'image/jpeg',
      };
      setSelfie(selfieData);
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        console.log('Error taking selfie:', error);
        setErrorMessage(t('verifyProfile.errors.selfie'));
        setShowErrorModal(true);
      }
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      setErrorMessage(t('verifyProfile.errors.missingId'));
      setShowErrorModal(true);
      return;
    }
    if (!selfie) {
      setErrorMessage(t('verifyProfile.errors.missingSelfie'));
      setShowErrorModal(true);
      return;
    }

    try {
      setIsUploading(true);
      const formData = new FormData();
      
      formData.append('id_card', {
        uri: file.uri,
        name: file.name,
        type: file.type,
      } as any);

      formData.append('selfie', {
        uri: selfie.uri,
        name: selfie.name,
        type: selfie.type,
      } as any);

      const response = await verifyProfile(formData).unwrap();
      
      // Check if status is pending in the response
      const status = response?.data?.status;
      if (status === 'pending') {
        setSuccessMessage(t('verifyProfile.success.pending'));
      } else {
        setSuccessMessage(
          response?.message || t('verifyProfile.success.fallbackMessage'),
        );
      }
      
      setShowSuccessModal(true);
    } catch (error: any) {
      console.log('Error verifying profile:', error);
      const errorMsg =
        error?.data?.message ||
        error?.data?.data?.message ||
        error?.message ||
        t('verifyProfile.errors.generic');
      setErrorMessage(errorMsg);
      setShowErrorModal(true);
    } finally {
      setIsUploading(false);
    }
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
                {heading || t('verifyProfile.modal.heading')}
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
                {file
                  ? t('verifyProfile.upload.fileUploaded')
                  : t('verifyProfile.upload.file')}
              </Text>
            </Row>
          </TouchableOpacity>

          <Text style={styles.and}>{t('verifyProfile.upload.and')}</Text>

          <TouchableOpacity onPress={handleSelfiePick} style={styles.uploadBtn}>
            <Row style={{ alignItems: 'center', justifyContent: 'center' }}>
              <View style={styles.addmore}>
                <Image source={images.icons.black} style={styles.addicon} />
              </View>
              <Text style={styles.uploadBtnText} size={16} family="JosefinSans">
                {selfie
                  ? t('verifyProfile.upload.selfieAdded')
                  : t('verifyProfile.upload.selfie')}
              </Text>
            </Row>
          </TouchableOpacity>

          <Button
            text={
              isUploading || isLoading
                ? t('verifyProfile.buttons.uploading')
                : t('verifyProfile.buttons.submit')
            }
            onPress={handleSubmit}
            size={18}
            weight="bold"
            style={styles.submitBtn}
            rightIcon
            disabled={isUploading || isLoading || !file || !selfie}
          />
        </View>
      </View>

      <DialogBox
        visible={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false);
          setFile(null);
          setSelfie(null);
          onPress();
        }}
        heading={t('verifyProfile.success.heading')}
        subheading={successMessage}
        status="correct"
        button={[
          {
            text: t('settings.buttons.ok'),
            onPress: () => {
              setShowSuccessModal(false);
              setFile(null);
              setSelfie(null);
              onPress();
            },
          },
        ]}
      />

      <DialogBox
        visible={showErrorModal}
        onClose={() => {
          setShowErrorModal(false);
        }}
        heading={t('verifyProfile.errors.heading')}
        subheading={errorMessage}
        status="warning"
        button={[
          {
            text: t('settings.buttons.ok'),
            onPress: () => {
              setShowErrorModal(false);
            },
          },
        ]}
      />
    </Modal>
  );
};
