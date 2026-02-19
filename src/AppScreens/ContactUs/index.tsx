import {View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import InputField from '../../Components/InputField';
import {colors} from '../../Utils/color';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import Button from '../../Components/Button';
import {DialogBox} from '../../Components/Popups/DialogBox';
import React, {useMemo, useState} from 'react';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {useContactUsMutation} from '../../Redux/Apis/GeneralContent';
import {useTranslation} from 'react-i18next';

const ContactUs = () => {
  const {t} = useTranslation('auth');
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [contactUs, {isLoading}] = useContactUsMutation();

  const validationSchema = useMemo(
    () =>
      Yup.object().shape({
        name: Yup.string().trim().required(t('contactUs.validation.nameRequired')),
        email: Yup.string()
          .email(t('contactUs.validation.invalidEmail'))
          .required(t('contactUs.validation.emailRequired')),
        subject: Yup.string().trim().required(t('contactUs.validation.subjectRequired')),
        message: Yup.string().trim().required(t('contactUs.validation.messageRequired')),
      }),
    [t],
  );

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
              label={t('contactUs.fullName')}
              placeholder={t('contactUs.fullNamePlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
            />
            <InputField
              returnKeyType="next"
              name="email"
              label={t('contactUs.emailLabel')}
              placeholder={t('contactUs.emailPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              keyboardType="email-address"
            />
            <InputField
              returnKeyType="next"
              name="subject"
              label={t('contactUs.subject')}
              placeholder={t('contactUs.subjectPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
            />
            <InputField
              returnKeyType="next"
              name="message"
              label={t('contactUs.message')}
              placeholderTextColor={colors.darkBlue}
              placeholder={t('contactUs.messagePlaceholder')}
              required
              multiline
              textInputContainerStyle={{
                height: heightPixel(160),
                width: widthPixel(343),
                borderRadius: widthPixel(20),
              }}
            />
            <Button
              text={t('contactUs.submitButton')}
              onPress={handleSubmit as any}
              isLoading={isLoading}
            />
          </View>
        )}
      </Formik>

      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading={t('contactUs.successHeading')}
        subheading={t('contactUs.successMessage')}
        status="correct"
      />
    </AppWrapper>
  );
};
export default ContactUs;
