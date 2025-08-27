import { Image, TouchableOpacity, View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { images } from '../../Assets/Images';
import { styles } from './styles';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import PhoneNumberTextInput from '../../Components/Phone';
import { useState } from 'react';
import Dropdown from '../../Components/DropDown';
import Row from '../../Components/Row';
import { ToggleButton } from '../../Components/ToggleButton';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';

const Signup = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [check, setCheck] = useState(false);
  type DropdownItem = {
    id: number;
    title: string;
    style: object;
  };

  const [selectedLanguage, setLanguage] = useState<DropdownItem | null>(null);

  const Language: DropdownItem[] = [
    { id: 1, title: 'English', style: {} },
    { id: 2, title: 'French', style: {} },
    { id: 3, title: 'Arabic', style: {} },
    { id: 4, title: 'Turkish', style: {} },
  ];

  const handleSignUp = () => {
    setDialogVisible(true);
  };

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '20%' }} scroll>
      <Header
        heading="Sign Up"
        subheading="Enter your details to register your account"
      />
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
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
        label="Full Name"
        placeholder="Enter full name"
        placeholderTextColor={colors.darkBlue}
        required
      />
      <PhoneNumberTextInput
        label='Phone Number'
        onChangeText={text => { }}
        onChangeCountry={country => { }}
        onBlur={() => { }}
      />
      <InputField
        returnKeyType="next"
        name="password"
        label="Password"
        placeholder="Enter password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      <InputField
        returnKeyType="next"
        name="confrimpassword"
        label="Confirm Password"
        placeholder="Confirm password"
        placeholderTextColor={colors.darkBlue}
        required
        secureTextEntry
      />
      {/* <Text size={14} family="JosefinSans" weight="bold" style={styles.label}>Language</Text> */}
      <Dropdown
        labelStyle={{ marginLeft: widthPixel(35) }}
        label="Select Language"
        required
        items={Language}
        selectedItem={selectedLanguage}
        onItemSelect={item => setLanguage(item)}
        placeholder="Select language"
        style={{ marginRight: vh * 3, width: widthPixel(340), height: heightPixel(60) }}
      />
      <InputField
        returnKeyType="next"
        name="referalcode"
        label="Referral Code"
        placeholder="Enter referral code (Optional)"
        placeholderTextColor={colors.darkBlue}
      />
      <InputField
        returnKeyType="next"
        name="AffiliateCode"
        label="Affiliate Code"
        placeholder="Enter affiliate code (Optional)"
        placeholderTextColor={colors.darkBlue}
      />

      <Row justify="space-evenly">
        <View style={styles.assetStyle}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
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
        <TouchableOpacity
          onPress={() => {
            navigate('Login');
          }}>
          <Text size={14} weight="bold" style={styles.login}>
            Login
          </Text>
        </TouchableOpacity>
      </Row>

      <DialogBox
        visible={isDialogVisible}
        onClose={() => {
          setDialogVisible(false);
          navigate('UsernameScreen');
        }}
        heading="Successful"
        subheading="Account registered successfully!"
        status="correct"
      />
    </AppWrapper>
  );
};

export default Signup;
