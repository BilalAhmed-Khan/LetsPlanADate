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

const LoginScreen = () => {
  const [check, setCheck] = useState(false);

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '27%'}}>
      <Text
        style={styles.title}
        size={30}
        family="PlusJakartaSans"
        weight="bold">
        Login
      </Text>
      <Text family="PlusJakartaSans" size={16} style={styles.subheading}>
        Enter your details to log into your account
      </Text>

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
              <View style={styles.assetStyle}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <ToggleButton check={check} setCheck={setCheck} />
                  <TouchableOpacity>
                    <Text style={styles.rememberText} family="JosefinSans">
                      Remember Me
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <Text
                family="JosefinSans"
                weight="semibold"
                style={styles.forget}>
                Forgot Password?
              </Text>
            </Row>
            <Button weight="bold" size={16} text="Sign In" onPress={() => {}} />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default LoginScreen;
