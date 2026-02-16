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
 
        <Header
          heading="Verify Your Profile"
          headingSize={20}
          weight="semibold"
          backIcon={true}
          goBack={goBack}
        />
   
      <View style={styles.container}>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Online dating works best when everyone feels safe, confident, and excited to connect. Verifying your identity on Let's Plan a Date helps create a trusted community where real people can meet with peace of mind.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          When you verify your identity:
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          ✅ You Build Instant Trust – A verified badge shows potential matches that you are exactly who you say you are. This immediately makes others feel more comfortable starting a conversation with you.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          ✅ You Stand Out From the Crowd – Verified profiles get more attention because people naturally prefer engaging with someone they know is authentic.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          ✅ You Increase Your Match Quality – When others feel safe, they're more open, more responsive, and more likely to plan a real date.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          ✅ You Help Prevent Fake Profiles & Catfishing – By verifying, you contribute to a safer dating environment for everyone.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          ✅ You Date With Confidence – Knowing that others are verified (and seeing that you are too) creates a more relaxed, enjoyable experience.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Online dating should feel exciting — not uncertain. Verification helps turn "Is this person real?" into "When should we meet?"
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Take a minute to verify your identity today and show matches you're serious about making real connections.
        </Text>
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
