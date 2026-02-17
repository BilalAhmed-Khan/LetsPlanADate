import React from 'react';
import { View } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import InputField from '../../Components/InputField';
import Row from '../../Components/Row';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { vh } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const getDateOfBirthSchema = () =>
  Yup.object().shape({
    month: Yup.number()
      .typeError(() => i18n.t('onboarding:dateOfBirth.validationMonth'))
      .min(1, () => i18n.t('onboarding:dateOfBirth.validationMonthRange'))
      .max(12, () => i18n.t('onboarding:dateOfBirth.validationMonthRange'))
      .required(() => i18n.t('onboarding:dateOfBirth.validationMonthRequired')),
    day: Yup.number()
      .typeError(() => i18n.t('onboarding:dateOfBirth.validationDayRange'))
      .min(1, () => i18n.t('onboarding:dateOfBirth.validationDayRange'))
      .max(31, () => i18n.t('onboarding:dateOfBirth.validationDayRange'))
      .required(() => i18n.t('onboarding:dateOfBirth.validationDayRequired')),
    year: Yup.number()
      .typeError(() => i18n.t('onboarding:dateOfBirth.validationYear'))
      .min(1900, () => i18n.t('onboarding:dateOfBirth.validationYear'))
      .max(new Date().getFullYear(), () => i18n.t('onboarding:dateOfBirth.validationYearFuture'))
      .required(() => i18n.t('onboarding:dateOfBirth.validationYearRequired')),
  });

const DateofBirth = () => {
  const { t } = useTranslation('onboarding');
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const saveBirthDate = async (values: { month: string, day: string, year: string }) => {
    const response = await updateProfile({ date_of_birth: `${values.year}-${values.month}-${values.day}` })
    console.log('DateofBirth response: ', response);

    if (response?.data?.status) {
      navigate('GenderScreen');
    }
  }

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ marginLeft: vh, width: '100%' }}>
        <Header
          heading={t('dateOfBirth.heading')}
          subheading={t('dateOfBirth.subheading')}
          subheadingSize={17}
          showRequired
        />
      </View>

      <Formik
        initialValues={{ month: '', day: '', year: '' }}
        validationSchema={getDateOfBirthSchema()}
        onSubmit={saveBirthDate}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <Row style={{ marginVertical: 20 }}>
              <InputField
                returnKeyType="next"
                name="month"
                label={t('dateOfBirth.birthDate')}
                placeholder={t('dateOfBirth.placeholderMM')}
                placeholderTextColor={colors.darkBlue}
                required
                value={values.month}
                onChangeText={handleChange('month')}
                onBlur={handleBlur('month')}
                error={touched.month && errors.month ? errors.month : ''}
                textInputContainerStyle={{ width: '100%' }}
                containerStyle={{
                  width: '30%',
                  marginRight: 10,
                  marginTop: -vh * 1.5,
                }}
                keyboardType="numeric"
                editable={!isLoading}
              />

              <InputField
                returnKeyType="next"
                name="day"
                label=" "
                placeholder={t('dateOfBirth.placeholderDD')}
                placeholderTextColor={colors.darkBlue}
                value={values.day}
                onChangeText={handleChange('day')}
                onBlur={handleBlur('day')}
                error={touched.day && errors.day ? errors.day : ''}
                textInputContainerStyle={{ width: '100%' }}
                containerStyle={{
                  width: '30%',
                  marginRight: 10,
                  marginTop: -vh * 1.5,
                }}
                keyboardType="numeric"
                editable={!isLoading}
              />

              <InputField
                returnKeyType="next"
                label=" "
                name="year"
                placeholder={t('dateOfBirth.placeholderYYYY')}
                placeholderTextColor={colors.darkBlue}
                value={values.year}
                onChangeText={handleChange('year')}
                onBlur={handleBlur('year')}
                error={touched.year && errors.year ? errors.year : ''}
                textInputContainerStyle={{ width: '100%' }}
                containerStyle={{
                  width: '30%',
                  marginRight: 10,
                  marginTop: -vh * 1.5,
                }}
                keyboardType="numeric"
                editable={!isLoading}
              />
            </Row>

            <Button text={t('common.next')} isLoading={isLoading} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default DateofBirth;
