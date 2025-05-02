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
import {vh} from '../../Utils/helpers';

const ForgotPassword = () => {
  const [check, setCheck] = useState(false);

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '27%'}}>
      <Text
        style={styles.title}
        size={30}
        family="PlusJakartaSans"
        weight="bold">
        Enter Email Address
      </Text>
      <Text family="PlusJakartaSans" size={16} style={styles.subheading}>
        Enter your email address and you will receive a verification code
      </Text>

      <Formik
        initialValues={{email: ''}}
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

            <Button
              weight="bold"
              size={16}
              text="Continue"
              onPress={() => {}}
              style={{marginTop: vh * 3}}
            />
            <TouchableOpacity>
              <Text
                family="JosefinSans"
                weight="semibold"
                size={16}
                style={styles.forget}>
                Back to login
              </Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default ForgotPassword;
