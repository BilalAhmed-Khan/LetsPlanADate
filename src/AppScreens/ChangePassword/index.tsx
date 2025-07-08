import {useState} from 'react';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import InputField from '../../Components/InputField';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {View} from 'react-native';
import {goBack, navigate} from '../../Utils/navigation';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import styles from './styles';
    
const ChangePassword = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);

  const handleSignUp = () => {
    setDialogVisible(true);
  };
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '2%'}}>
   <View style={styles.container}>
      <InputField
        returnKeyType="done"
        name="currentPassword"
        label="Current Password"
        placeholder="Enter current password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <InputField
        returnKeyType="done"
        name="newPassword"
        label="New Password"
        placeholder="Enter new password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <InputField
        returnKeyType="done"
        name="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
        <DialogBox
          visible={isDialogVisible}
          onClose={() => {
            setDialogVisible(false);
           goBack();
          }}
          heading="Successful"
          subheading="Password has been updated successfully!"
          status="correct"
        />
      <Button
        text="Update"
        style={{width:widthPixel(343),marginTop:heightPixel(40)}}
        onPress={() => {
          handleSignUp();
        }}
      />
      </View>
    </AppWrapper>
  );
};
export default ChangePassword;
