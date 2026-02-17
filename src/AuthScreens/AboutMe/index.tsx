import React from 'react';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const getAboutSchema = () =>
  Yup.object().shape({
    about: Yup.string()
      .trim()
      .min(10, () => i18n.t('onboarding:aboutMe.validationMin'))
      .required(() => i18n.t('onboarding:aboutMe.validationAboutRequired')),
    about_match: Yup.string()
      .trim()
      .min(10, () => i18n.t('onboarding:aboutMe.validationMin'))
      .required(() => i18n.t('onboarding:aboutMe.validationAboutMatchRequired')),
  });

const AboutMe = () => {
  const { t } = useTranslation('onboarding');
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <Header
        heading={t('aboutMe.heading')}
        subheading={t('aboutMe.subheading')}
      />

      <Formik
        initialValues={{ about: '', about_match: '' }}
        validationSchema={getAboutSchema()}
        onSubmit={async (values) => {
          try {
            const response = await updateProfile(values);
            console.log('AboutMe response: ', response);

            if (response?.data?.status) {
              navigate('OptionsScreen');
            }
          } catch (error) {
            console.error('Error updating profile: ', error);
          }
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <InputField
              returnKeyType="next"
              name="about"
              label={t('aboutMe.about')}
              placeholder={t('aboutMe.aboutPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              multiline
              value={values.about}
              onChangeText={handleChange('about')}
              onBlur={handleBlur('about')}
              error={touched.about && errors.about ? errors.about : ''}
              textInputContainerStyle={{
                height: heightPixel(202),
                width: widthPixel(343),
                borderRadius: vh * 3,
              }}
              editable={!isLoading}
            />

            <InputField
              returnKeyType="next"
              name="about_match"
              label={t('aboutMe.aboutMatch')}
              placeholder={t('aboutMe.aboutMatchPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              multiline
              value={values.about_match}
              onChangeText={handleChange('about_match')}
              onBlur={handleBlur('about_match')}
              error={touched.about_match && errors.about_match ? errors.about_match : ''}
              textInputContainerStyle={{
                height: heightPixel(202),
                width: widthPixel(343),
                borderRadius: vh * 3,
              }}
              editable={!isLoading}
            />

            <Button text={t('common.next')} isLoading={isLoading} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default AboutMe;
