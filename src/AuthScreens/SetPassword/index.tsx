import {TouchableOpacity, View} from 'react-native';
import {images} from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import {styles} from './styles';
import {ToggleButton} from '../../Components/ToggleButton';
import {useState} from 'react';
import {Formik} from 'formik';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import {vh} from '../../Utils/helpers';
import {DialogBox} from '../../Components/Popups/DialogBox';
import Header from '../../Components/Header';
import {navigate} from '../../Utils/navigation';

const SetPassword = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const handleSignUp = () => {
    setDialogVisible(true);
    // navigate('Login');
  };
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '27%'}}>
      <View style={{alignSelf: 'flex-start'}}>
        <Header
          heading="Set Password"
          subheading="Set new password for your account"
        />
      </View>
      <Formik
        initialValues={{Newpassword: '', confirmpassword: ''}}
        onSubmit={values => {
          console.log('Login:', values);
        }}>
        {() => (
          <>
            <InputField
              returnKeyType="done"
              name="Newpassword"
              label="New Password"
              placeholder="Enter new password"
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              leftIcon={images.icons.lock}
            />
            <InputField
              returnKeyType="done"
              name="confirmpassword"
              label="Confirm Password"
              placeholder="Confirm password"
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              leftIcon={images.icons.lock}
            />

            <Button
              weight="bold"
              size={16}
              text="Update"
              onPress={() => {
                handleSignUp();
              }}
              style={{marginTop: vh * 3}}
            />
            <TouchableOpacity
              onPress={() => {
                navigate('Login');
              }}>
              <Text
                family="JosefinSans"
                weight="semibold"
                size={16}
                style={styles.forget}>
                Back to login
              </Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
      <DialogBox
        visible={isDialogVisible}
        onClose={() => {
          setDialogVisible(false);
          navigate('Login');
        }}
        heading="Successful"
        subheading="Password updated successfully!"
        status="correct"
      />
    </AppWrapper>
  );
};

export default SetPassword;
