import { TouchableOpacity, View } from 'react-native';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { styles } from './styles';
import { useCallback, useEffect, useState } from 'react';
import { Formik } from 'formik';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import { vh } from '../../Utils/helpers';
import Header from '../../Components/Header';
import { navigate } from '../../Utils/navigation';
import {
  useForgotPasswordMutation,
  useVerifycodeMutation,
} from '../../Redux/Apis/Auth';
import { verificationSchema } from '../../Utils/validators';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';

const VerificationCode = ({ route }) => {
  const { t } = useTranslation('auth');
  const { email } = route.params;

  const [countdown, setCountdown] = useState(50);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const [verifyCode, { isLoading }] = useVerifycodeMutation();
  const [forgetPassword, { isLoading: isLoadingResend }] =
    useForgotPasswordMutation();

  const onResendCode = useCallback(async () => {
    const payload = new FormData();
    payload.append('email', email);
    const response = await forgetPassword(payload);
    if (response?.data?.status) {
      Toast.show({
        type: 'success',
        text1: t('verificationCode.codeSentSuccess'),
      });
    }
  }, [t]);

  const handleVerifyCode = async (values: { verification: string }) => {
    try {
      const payload = new FormData();
      payload.append('email', email);
      payload.append('token', values.verification);

      const response = await verifyCode(payload).unwrap();
      console.log('Forgot Password Response:', response);

      if (response?.status) {
        navigate('SetPassword', { email: email, token: values.verification });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '25%' }}>
      <View>
        <Header
          heading={t('verificationCode.title')}
          headingSize={30}
          subheading={t('verificationCode.subheading')}
        />
      </View>
      <Formik
        validationSchema={verificationSchema}
        initialValues={{ verification: '' }}
        onSubmit={handleVerifyCode}>
        {({
          handleSubmit,
          values,
          errors,
          touched,
          handleBlur,
          handleChange,
        }) => (
          <>
            <InputField
              returnKeyType="done"
              name="verification"
              label={t('verificationCode.label')}
              placeholder={t('verificationCode.placeholder')}
              placeholderTextColor={colors.darkBlue}
              required
              editable={!isLoading}
              value={values.verification}
              onBlur={handleBlur('verification')}
              onChangeText={handleChange('verification')}
              error={
                touched.verification ? errors.verification : errors.verification
              }
            />

            <Row justify="space-between" style={styles.assetStyle}>
              <Text family="JosefinSans" weight="semibold" size={16}>
                00:{countdown < 10 ? `0${countdown}` : countdown}
              </Text>
              {countdown < 1 && (
                <TouchableOpacity
                  disabled={isLoadingResend}
                  onPress={onResendCode}>
                  <Text
                    family="JosefinSans"
                    weight="semibold"
                    size={16}
                    style={styles.forget}>
                    {t('verificationCode.resendCode')}
                  </Text>
                </TouchableOpacity>
              )}
            </Row>

            <Button
              weight="bold"
              size={16}
              text={t('verificationCode.continue')}
              isLoading={isLoading}
              onPress={handleSubmit}
              style={{ marginTop: vh * 3 }}
            />
            <TouchableOpacity
              disabled={isLoading}
              onPress={() => {
                navigate('Login');
              }}>
              <Text
                family="JosefinSans"
                weight="semibold"
                size={16}
                style={styles.backtologin}>
                {t('verificationCode.backToLogin')}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default VerificationCode;
