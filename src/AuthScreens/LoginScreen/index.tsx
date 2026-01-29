import { TouchableOpacity, View } from 'react-native';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { styles } from './styles';
import { ToggleButton } from '../../Components/ToggleButton';
import { useState } from 'react';
import { Formik } from 'formik';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import { navigate } from '../../Utils/navigation';
import { heightPixel } from '../../Utils/helpers';
import React from 'react';
import { loginValidation } from '../../Utils/validators';
import { useLoginMutation } from '../../Redux/Apis/Auth';
import useAppDispatch from '../../Hooks/useAppDispatch';
import {
  getRememberedCredetials,
  rememberCredentials,
} from '../../Redux/Slice/AuthSlice';
import useAppSelector from '../../Hooks/useAppSelector';
import { DialogBox } from '../../Components/Popups/DialogBox';

const LoginScreen = () => {
  const dispatch = useAppDispatch();
  const rememberedCredentials = useAppSelector(getRememberedCredetials);

  const [check, setCheck] = useState(
    rememberedCredentials?.isRemembered || false,
  );
  const [login, { isLoading }] = useLoginMutation();
  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [errorModalMessage, setErrorModalMessage] = useState('');

  const getLoginErrorMessage = (err: any): string => {
    if (!err) return 'Invalid email or password. Please try again.';
    const d = err?.data;
    if (d) {
      return (
        d?.message ||
        d?.error ||
        d?.data?.message ||
        d?.data?.error ||
        d?.errors?.message ||
        (typeof d === 'string' ? d : '')
      );
    }
    if (err?.status === 'FETCH_ERROR') {
      return err?.error || 'Network error. Please check your internet connection.';
    }
    if (err?.status === 401) return 'Invalid email or password. Please try again.';
    if (err?.message) return err.message;
    return 'Invalid email or password. Please try again.';
  };

  const onLogin = async (values: { email: string; password: string }) => {
    if (check)
      dispatch(
        rememberCredentials({
          isRemembered: true,
          email: values?.email,
          password: values?.password,
        }),
      );
    else
      dispatch(
        rememberCredentials({ isRemembered: false, email: '', password: '' }),
      );

    const response = await login(values);

    if ('error' in response) {
      setErrorModalMessage(getLoginErrorMessage((response as any).error));
      setErrorModalVisible(true);
    }
  };

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '27%' }}>
      <Header
        heading="Login"
        subheading="Enter your details to log into your account"
      />

      <Formik
        initialValues={{
          email: rememberedCredentials?.email || '',
          password: rememberedCredentials?.password || '',
        }}
        validationSchema={loginValidation}
        onSubmit={onLogin}>
        {({
          values,
          handleChange,
          handleBlur,
          handleSubmit,
          errors,
          touched,
        }) => (
          <>
            <InputField
              returnKeyType="next"
              name="email"
              label="Email Address"
              placeholder="Enter email address"
              placeholderTextColor={colors.darkBlue}
              required
              editable={!isLoading}
              leftIcon={images.icons.mail}
              keyboardType="email-address"
              value={values.email}
              onBlur={handleBlur('email')}
              onChangeText={handleChange('email')}
              error={touched.email ? errors.email : errors.email}
            />
            <InputField
              returnKeyType="done"
              name="password"
              label="Password"
              placeholder="Enter password"
              placeholderTextColor={colors.darkBlue}
              required
              editable={!isLoading}
              secureTextEntry
              leftIcon={images.icons.lock}
              value={values.password}
              onBlur={handleBlur('password')}
              onChangeText={handleChange('password')}
              error={touched.password ? errors.password : errors.password}
            />
            <Row justify="space-between" style={{ width: '100%' }}>
              {/* <View style={styles.assetStyle}> */}
              <Row>
                <ToggleButton
                  disabled={isLoading}
                  check={check}
                  setCheck={setCheck}
                />

                <Text style={styles.rememberText} family="JosefinSans">
                  Remember Me
                </Text>
                {/* </View> */}
              </Row>
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => {
                  navigate('ForgotPassword');
                }}>
                <Text
                  family="JosefinSans"
                  weight="semibold"
                  style={styles.forget}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </Row>
            <Button
              weight="bold"
              size={16}
              isLoading={isLoading}
              text="Sign In"
              onPress={handleSubmit}
            />
            <Row style={{ marginTop: heightPixel(210) }}>
              <Text>Dont' have an account? </Text>
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => {
                  navigate('Signup');
                }}>
                <Text style={styles.forget2}>Signup</Text>
              </TouchableOpacity>
            </Row>
            {/* <TouchableOpacity
              disabled={isLoading}
              onPress={() => {
                navigate('RecentPictures');
              }}
              style={{
                marginTop: heightPixel(20),
                padding: 10,
                backgroundColor: colors.orange,
                borderRadius: 8,
                alignSelf: 'center',
              }}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>
                Test: Image Upload (Onboarding)
              </Text>
            </TouchableOpacity> */}
            <DialogBox
              visible={errorModalVisible}
              onClose={() => setErrorModalVisible(false)}
              heading="Error"
              subheading={errorModalMessage || 'Something went wrong. Please try again.'}
              status="warning"
            />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default LoginScreen;
