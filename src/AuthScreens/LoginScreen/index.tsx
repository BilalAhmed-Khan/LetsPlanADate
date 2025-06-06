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
            <Row justify="space-evenly">
              {/* <View style={styles.assetStyle}> */}
              <Row style={{width: '60%'}}>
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
            <Button weight="bold" size={16} text="Sign In" onPress={() => {}} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default LoginScreen;
