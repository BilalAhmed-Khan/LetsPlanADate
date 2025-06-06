import {TouchableOpacity, View} from 'react-native';
import {images} from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import {styles} from './styles';
import {useState} from 'react';
import {Formik} from 'formik';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import {vh} from '../../Utils/helpers';
import Header from '../../Components/Header';
import {navigate} from '../../Utils/navigation';

const VerificationCode = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '25%'}}>
      <View>
        <Header
          heading=" Enter Verification Code"
          headingSize={28}
          subheading="Enter the verification code sent to your email address"
        />
      </View>
      <Formik
        initialValues={{verification: ''}}
        onSubmit={values => {
          navigate('SetPassword');
        }}>
        {({handleSubmit}) => (
          <>
            <InputField
              returnKeyType="done"
              name="verification"
              label="Verification Code"
              placeholder="Enter verification code"
              placeholderTextColor={colors.darkBlue}
              required
              leftIcon={images.icons.mail}
            />

            <Row justify="space-between" style={styles.assetStyle}>
              <Text family="JosefinSans" weight="semibold" size={16}>
                00:50
              </Text>
              <TouchableOpacity>
                <Text
                  family="JosefinSans"
                  weight="semibold"
                  size={16}
                  style={styles.forget}>
                  Resend Code
                </Text>
              </TouchableOpacity>
            </Row>

            <Button
              weight="bold"
              size={16}
              text="Continue"
              onPress={handleSubmit}
              style={{marginTop: vh * 3}}
            />
            <TouchableOpacity
              onPress={() => {
                navigate('Login');
              }}>
              <Text
                family="JosefinSans"
                weight="semibold"
                size={16}
                style={styles.backtologin}>
                Back to login
              </Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default VerificationCode;
