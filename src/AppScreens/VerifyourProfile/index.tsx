import { View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import { styles } from './styles';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import Button from '../../Components/Button';
import React, { useState } from 'react';
import { VerifyModal } from '../../Components/Popups/VerifyModal';
import { images } from '../../Assets/Images';
import SafeImage from '../../Components/SafeImage';
import { goBack } from '../../Utils/navigation';

const VerifyYourProfile = () => {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '10%' }}>
      <View>
        <Header
          heading="Verify Your Profile"
          headingSize={20}
          weight="semibold"
          backIcon={true}
          goBack={goBack}
        />
      </View>
      <View style={styles.container}>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor. Cum sociis
          natoque penatibus et magnis dis parturient montes, nascetur ridiculus
          mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus
          mollis orci, sed rhoncus sapien nunc eget odio. Lorem ipsum dolor sit
          amet
        </Text>
        <Text size={22} weight="regular">
          Get More Responses:
        </Text>
        <Text style={styles.Res} weight='semibold'>Show you are real</Text>
        <Button
          text="Verify Now"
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
        heading="Verify"
        subheading="Upload your driver's license or government issued ID and take a selfie to verify your identity. Once your identity is verified you will get a blue check next to your profile name."
      />
    </AppWrapper>
  );
};
export default VerifyYourProfile;
