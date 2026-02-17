import React from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import InputField from '../../Components/InputField';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { navigate } from '../../Utils/navigation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const getUsernameSchema = () =>
  Yup.object().shape({
    username: Yup.string()
      .trim()
      .min(3, () => i18n.t('onboarding:username.validationMin'))
      .max(20, () => i18n.t('onboarding:username.validationMax'))
      .required(() => i18n.t('onboarding:username.validationRequired')),
  });

const UsernameScreen = () => {
  const { t } = useTranslation('onboarding');
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const saveUsername = async (values: { username: string }) => {
    const response = await updateProfile({ username: values.username })
    console.log('username response: ', response);

    if (response?.data?.status) {
      navigate('DateofBirth');
    }
  }

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <Header
        heading={t('username.heading')}
        subheading={t('username.subheading')}
        showRequired
      />

      <Formik
        initialValues={{ username: '' }}
        validationSchema={getUsernameSchema()}
        onSubmit={saveUsername}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
          <>
            <InputField
              returnKeyType="next"
              name="username"
              label={t('username.label')}
              placeholder={t('username.placeholder')}
              placeholderTextColor={colors.darkBlue}
              required
              value={values.username}
              onChangeText={handleChange('username')}
              onBlur={handleBlur('username')}
              error={errors.username}
              editable={!isLoading}
            />

            <Button text={t('common.next')} isLoading={isLoading} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default UsernameScreen;
