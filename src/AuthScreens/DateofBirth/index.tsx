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

// ✅ Validation Schema
const DateOfBirthSchema = Yup.object().shape({
  month: Yup.number()
    .typeError('Enter a valid month')
    .min(1, 'Must be between 1 and 12')
    .max(12, 'Must be between 1 and 12')
    .required('Month is required'),
  day: Yup.number()
    .typeError('Enter a valid day')
    .min(1, 'Must be between 1 and 31')
    .max(31, 'Must be between 1 and 31')
    .required('Day is required'),
  year: Yup.number()
    .typeError('Enter a valid year')
    .min(1900, 'Enter a valid year')
    .max(new Date().getFullYear(), 'Year cannot be in the future')
    .required('Year is required'),
});

const DateofBirth = () => {

  const [updateProfile, { isLoading }] = useUpdateProfileMutation()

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
          heading="Your Birth Date"
          subheading="Your profile will show your age not your date of birth"
          subheadingSize={17}
          showRequired
        />
      </View>

      {/* ✅ Wrap in Formik */}
      <Formik
        initialValues={{ month: '', day: '', year: '' }}
        validationSchema={DateOfBirthSchema}
        onSubmit={saveBirthDate}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <Row style={{ marginVertical: 20 }}>
              <InputField
                returnKeyType="next"
                name="month"
                label="Birth Date"
                placeholder="MM"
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
                placeholder="DD"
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
                placeholder="YYYY"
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

            <Button text="Next" isLoading={isLoading} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default DateofBirth;
