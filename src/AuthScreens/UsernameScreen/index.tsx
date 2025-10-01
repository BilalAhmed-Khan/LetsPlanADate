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

// ✅ Validation Schema with Yup
const UsernameSchema = Yup.object().shape({
  username: Yup.string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username cannot be longer than 20 characters')
    .required('Username is required'),
});

const UsernameScreen = () => {

  const [updateProfile, { isLoading }] = useUpdateProfileMutation()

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
        heading="What's Your Username"
        subheading={`This is how it will appear on your profile. 
You can't change this later`}
        showRequired
      />

      {/* ✅ Wrap with Formik */}
      <Formik
        initialValues={{ username: '' }}
        validationSchema={UsernameSchema}
        onSubmit={saveUsername}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
          <>
            <InputField
              returnKeyType="next"
              name="username"
              label="Username"
              placeholder="Enter username"
              placeholderTextColor={colors.darkBlue}
              required
              value={values.username}
              onChangeText={handleChange('username')}
              onBlur={handleBlur('username')}
              error={errors.username}
              editable={!isLoading}
            />

            <Button text="Next" isLoading={isLoading} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default UsernameScreen;
