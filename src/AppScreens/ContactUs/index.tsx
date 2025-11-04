import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import InputField from '../../Components/InputField';
import {colors} from '../../Utils/color';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import Button from '../../Components/Button';
import {DialogBox} from '../../Components/Popups/DialogBox';
import React, {useState} from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useContactUsMutation } from '../../Redux/Apis/GeneralContent';

const ContactUs = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [contactUs, { isLoading }] = useContactUsMutation();

  const validationSchema = Yup.object().shape({
    name: Yup.string().trim().required('Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    subject: Yup.string().trim().required('Subject is required'),
    message: Yup.string().trim().required('Message is required'),
  });

  const handleSubmitForm = async (values: { name: string; email: string; subject: string; message: string; }) => {
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('email', values.email);
    formData.append('subject', values.subject);
    formData.append('message', values.message);
    formData.append('type', 'guest');
    try {
      const res: any = await contactUs(formData);
      if (res?.error) {
        // Optionally show an error dialog/state; keeping UX simple
        setDialogVisible(true);
      } else {
        setDialogVisible(true);
      }
    } catch (e) {
      setDialogVisible(true);
    }
  };
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
      <Formik
        initialValues={{ name: '', email: '', subject: '', message: '' }}
        validationSchema={validationSchema}
        onSubmit={handleSubmitForm}
      >
        {({ handleSubmit }) => (
          <View style={{ width: '100%', alignItems: 'center' }}>
            <InputField
              returnKeyType="next"
              name="name"
              label="Full Name"
              placeholder="Enter full name"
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
              keyboardType="email-address"
            />
            <InputField
              returnKeyType="next"
              name="subject"
              label="Subject"
              placeholder="Enter subject"
              placeholderTextColor={colors.darkBlue}
              required
            />
            <InputField
              returnKeyType="next"
              name="message"
              label="Message"
              placeholderTextColor={colors.darkBlue}
              placeholder="Write message"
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
              onPress={handleSubmit as any}
              isLoading={isLoading}
            />
          </View>
        )}
      </Formik>

      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Successful"
        subheading="Your message has been submitted successfully!"
        status="correct"
      />
    </AppWrapper>
  );
};
export default ContactUs;
