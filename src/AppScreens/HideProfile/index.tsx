import React, {useState} from 'react';
import {ActivityIndicator, Modal, View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import Row from '../../Components/Row';
import ToggleSwitch from 'toggle-switch-react-native';
import {useHideProfileToggleMutation} from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

const HideProfile = () => {
  const [isProfileHidden, setIsProfileHidden] = useState(false);
  const [hideProfileToggle, {isLoading}] = useHideProfileToggleMutation();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleToggle = async (isOn: boolean) => {
    try {
      const response = await hideProfileToggle().unwrap();
      setIsProfileHidden(response?.data?.is_hide ?? isOn);
      setSuccessMessage(response?.data?.message ?? 'Profile visibility updated successfully.');
      setShowSuccessModal(true);
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Could not update hide profile',
      });
    }
  };

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
     
      <View style={styles.container}>
        <Row style={{width: '100%'}} align="flex-start">
          <Text
            family="PlusJakartaSans"
            size={14}
            style={{textAlign: 'left', lineHeight: 22, width: '88%'}}>
            Your profile can be hidden from the search and dashboard unless you
            like another member’s profile first.
          </Text>
          <ToggleSwitch
            isOn={isProfileHidden}
            onColor="#413EC1"
            offColor="#C0C0C0"
            size="medium"
            disabled={isLoading}
            onToggle={handleToggle}
          />
        </Row>
      </View>

      {/* Midscreen Loader */}
      <Modal
        visible={isLoading}
        transparent
        animationType="fade"
        statusBarTranslucent>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: widthPixel(10),
              padding: widthPixel(30),
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: widthPixel(200),
              minHeight: heightPixel(120),
            }}>
            <ActivityIndicator size="large" color={colors.orange} />
            <Text
              family="PlusJakartaSans"
              size={16}
              weight="medium"
              style={{
                marginTop: heightPixel(15),
                textAlign: 'center',
                color: colors.darkBlack,
              }}>
              Updating visibility...
            </Text>
          </View>
        </View>
      </Modal>

      <DialogBox
        visible={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        heading="Successful"
        subheading={successMessage}
        status="correct"
        button={[{text: 'Ok', onPress: () => setShowSuccessModal(false)}]}
      />
    </AppWrapper>
  );
};

export default HideProfile;
