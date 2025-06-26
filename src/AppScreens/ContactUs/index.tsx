import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import InputField from '../../Components/InputField';
import {colors} from '../../Utils/color';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import Button from '../../Components/Button';
import {DialogBox} from '../../Components/Popups/DialogBox';
import React, {useState} from 'react';

const ContactUs = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const handleContactUs = () => {
    setDialogVisible(true);
  };
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}} scroll>
      <View>
        <Header heading="Contact Us" headingSize={20} weight="semibold" />
      </View>
      <InputField
        returnKeyType="next"
        name="fullname"
        label="Full name"
        placeholder="Enter Full Name"
        placeholderTextColor={colors.darkBlue}
        required
      />
      <InputField
        returnKeyType="next"
        name="email"
        label="Email Address"
        placeholder="Enter email address"
        placeholderTextColor={colors.darkBlue}
        required
      />
      <InputField
        returnKeyType="next"
        name="Message"
        label="Message "
        placeholderTextColor={colors.darkBlue}
        placeholder="Write Message"
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(160),
          width: widthPixel(343),
          borderRadius: widthPixel(20),
        }}
      />
      <Button
        text="Next"
        onPress={() => {
          handleContactUs();
        }}
      />

      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Success"
        subheading="Your message has been submitted successfully!"
        status="correct"
      />
    </AppWrapper>
  );
};
export default ContactUs;
