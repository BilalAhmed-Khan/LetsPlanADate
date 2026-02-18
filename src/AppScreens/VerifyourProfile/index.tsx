import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import Button from '../../Components/Button';
import React, {useState} from 'react';
import {VerifyModal} from '../../Components/Popups/VerifyModal';
import {images} from '../../Assets/Images';
import SafeImage from '../../Components/SafeImage';
import {goBack} from '../../Utils/navigation';
import {useTranslation} from 'react-i18next';

const VerifyYourProfile = () => {
  const {t} = useTranslation('profile');
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '10%'}}>
 
      <Header
        heading={t('verifyProfile.header')}
        headingSize={20}
        weight="semibold"
        backIcon
        goBack={goBack}
      />
   
      <View style={styles.container}>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          {t('verifyProfile.paragraph1')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          {t('verifyProfile.paragraph2')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          {t('verifyProfile.paragraph3')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          {t('verifyProfile.paragraph4')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          {t('verifyProfile.paragraph5')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          {t('verifyProfile.paragraph6')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          {t('verifyProfile.paragraph7')}
        </Text>
        <Button
          text={t('verifyProfile.verifyButton')}
          style={{
            width: widthPixel(343),
            height: heightPixel(56),
          }}
          onPress={() => setModalVisible(true)}
        />
      </View>
      <VerifyModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onPress={() => setModalVisible(false)}
        heading={t('verifyProfile.modal.heading')}
        subheading={t('verifyProfile.modal.subheading')}
      />
    </AppWrapper>
  );
};
export default VerifyYourProfile;
