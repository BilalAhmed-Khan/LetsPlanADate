import {useState} from 'react';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import InputField from '../../Components/InputField';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {View} from 'react-native';
import {navigate} from '../../Utils/navigation';

const ChangePassword = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);

  const handleSignUp = () => {
    navigate('AuthNavigator', {screen: 'MyProfile'});
    setDialogVisible(true);
  };
  return (
    <AppWrapper scroll contentContainerStyle={{marginTop: '5%'}}>
      <View>
        <Header heading="Change Password" headingSize={20} />
      </View>
      <InputField
        returnKeyType="done"
        name="currentPassword"
        label="Current Password"
        placeholder="Enter Current Password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <InputField
        returnKeyType="done"
        name="newPassword"
        label="New Password"
        placeholder="Enter New Password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <InputField
        returnKeyType="done"
        name="confirmPassword"
        label="Confirm password"
        placeholder="Confirm password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <Button
        text="Update"
        onPress={() => {
          handleSignUp();
        }}
      />
      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Success"
        subheading="Password has been updated successfully!!"
        status="correct"
      />
    </AppWrapper>
  );
};
export default ChangePassword;
