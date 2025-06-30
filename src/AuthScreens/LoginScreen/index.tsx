import {TouchableOpacity, View} from 'react-native';
import {images} from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import {styles} from './styles';
import {ToggleButton} from '../../Components/ToggleButton';
import {useState} from 'react';
import {Formik} from 'formik';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import {navigate} from '../../Utils/navigation';
import {heightPixel} from '../../Utils/helpers';
import React from 'react';

const LoginScreen = () => {
  const [check, setCheck] = useState(false);

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '27%'}}>
      <Header
        heading="Login"
        subheading="Enter your details to log into your account"
      />

      <Formik
        initialValues={{email: '', password: ''}}
        onSubmit={values => {
          console.log('Login:', values);
          // navigate('AppNavigation', { screen: 'DrawerNavigation' });
        }}>
        {() => (
          <>
            <InputField
              returnKeyType="next"
              name="email"
              label="Email Address"
              placeholder="Enter your Email Address"
              placeholderTextColor={colors.darkBlue}
              required
              leftIcon={images.icons.mail}
            />
            <InputField
              returnKeyType="done"
              name="password"
              label="Password"
              placeholder="Enter Password"
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              leftIcon={images.icons.lock}
            />
            <Row justify="space-between" style={{width: '100%'}}>
              {/* <View style={styles.assetStyle}> */}
              <Row>
                <ToggleButton check={check} setCheck={setCheck} />

                <Text style={styles.rememberText} family="JosefinSans">
                  Remember Me
                </Text>
                {/* </View> */}
              </Row>
              <TouchableOpacity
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
              text="Sign In"
              onPress={() => {
                navigate('AppNavigation', {screen: 'DrawerNavigation'});
              }}
            />
            <Row style={{marginTop: heightPixel(210)}}>
              <Text>Dont' have an account? </Text>
              <TouchableOpacity
                onPress={() => {
                  navigate('Signup');
                }}>
                <Text style={styles.forget2}>Signup</Text>
              </TouchableOpacity>
            </Row>
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default LoginScreen;
