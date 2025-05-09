import {Image, TouchableOpacity, View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {images} from '../../Assets/Images';
import {styles} from './styles';
import InputField from '../../Components/InputField';
import {colors} from '../../Utils/color';
import PhoneNumberTextInput from '../../Components/Phone';
import {useState} from 'react';
import Dropdown from '../../Components/DropDown';
import Row from '../../Components/Row';
import {ToggleButton} from '../../Components/ToggleButton';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import {DialogBox} from '../../Components/Popups/DialogBox';

const Signup = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [check, setCheck] = useState(false);
  const [selectedLanguage, setLanguage] = useState<{
    id: number;
    title: string;
  } | null>(null);

  const Language = [
    {id: 1, title: 'English'},
    {id: 2, title: 'French'},
    {id: 3, title: 'Arabic'},
    {id: 4, title: 'Turkish'},
  ];

  const handleSignUp = () => {
    setDialogVisible(true);
  };

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '20%'}} scroll>
      <Header
        heading="Sign Up"
        subheading="Enter your details to register your account"
      />
      <View style={{alignItems: 'center', justifyContent: 'center'}}>
        <TouchableOpacity>
          <Image source={images.icons.blur} style={styles.image} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.cameraWrapper}>
          <Image source={images.icons.camera} style={styles.camera} />
        </TouchableOpacity>
      </View>

      <InputField
        returnKeyType="next"
        name="fullname"
        label="Full name"
        placeholder="Enter Full Name"
        placeholderTextColor={colors.darkBlue}
        required
      />
      <PhoneNumberTextInput />
      <InputField
        returnKeyType="next"
        name="password"
        label="Password"
        placeholder="Enter Password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <InputField
        returnKeyType="next"
        name="confrimpassword"
        label="Confirm Password"
        placeholder="Confirm Password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <Dropdown
        label="Language"
        required
        items={Language}
        selectedItem={selectedLanguage}
        onItemSelect={item => setLanguage(item)}
        placeholder="Select Language"
      />
      <InputField
        returnKeyType="next"
        name="referalcode"
        label="Referral Code"
        placeholder="Enter Referral Code (Optional)"
        placeholderTextColor={colors.darkBlue}
      />
      <InputField
        returnKeyType="next"
        name="AffiliateCode"
        label="Affiliate Code"
        placeholder="Enter Affiliate Code (Optional)"
        placeholderTextColor={colors.darkBlue}
      />

      <Row justify="space-evenly">
        <View style={styles.assetStyle}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <ToggleButton check={check} setCheck={setCheck} />
            <TouchableOpacity>
              <Text size={13} style={styles.rememberText} family="JosefinSans">
                I have read and agree to the terms and conditions.
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Row>

      <Button text="Sign Up" onPress={handleSignUp} />

      <Row>
        <Text size={14} weight="medium">
          Already have an account?
        </Text>
        <Text size={14} weight="bold" style={styles.login}>
          Login
        </Text>
      </Row>

      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Success"
        subheading="Account Registered successfully!!"
        status="correct"
      />
    </AppWrapper>
  );
};

export default Signup;
