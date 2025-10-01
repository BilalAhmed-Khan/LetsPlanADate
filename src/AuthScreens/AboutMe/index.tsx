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

// ✅ Validation Schema
const AboutSchema = Yup.object().shape({
  about: Yup.string()
    .trim()
    .min(10, 'Please write at least 10 characters')
    .required('About me is required'),
  about_match: Yup.string()
    .trim()
    .min(10, 'Please write at least 10 characters')
    .required('About my match is required'),
});

const AboutMe = () => {
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <Header
        heading="About Me"
        subheading="Share a brief introduction about yourself"
      />

      <Formik
        initialValues={{ about: '', about_match: '' }}
        validationSchema={AboutSchema}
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
              label="About"
              placeholder="About me"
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
              label="About My Match"
              placeholder="Tell us about your ideal match"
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

            <Button text={'Next'} isLoading={isLoading} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default AboutMe;
