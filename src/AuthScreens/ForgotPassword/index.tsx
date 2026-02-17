import { TouchableOpacity, View } from 'react-native';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { styles } from './styles';
import { Formik } from 'formik';
import Button from '../../Components/Button';
import { vh } from '../../Utils/helpers';
import Header from '../../Components/Header';
import { navigate } from '../../Utils/navigation';
import { forgotEmailValidation } from '../../Utils/validators';
import { useForgotPasswordMutation } from '../../Redux/Apis/Auth';
import { useTranslation } from 'react-i18next';

const ForgotPassword = () => {
  const { t } = useTranslation('auth');
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const handleForgotPassword = async (values: { email: string }) => {
    try {
      const payload = new FormData();
      payload.append('email', values.email);

      const response = await forgotPassword(payload).unwrap();
      console.log('Forgot Password Response:', response);

      if (response?.status) {
        navigate('VerificationCode', { email: values.email });
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '27%' }}>
      <View>
        <Header
          heading={t('forgotPassword.title')}
          subheading={t('forgotPassword.subheading')}
          subheadingSize={15}
        />
      </View>
      <Formik
        validationSchema={forgotEmailValidation}
        initialValues={{ email: '' }}
        onSubmit={handleForgotPassword}>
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
              label={t('forgotPassword.emailLabel')}
              placeholder={t('forgotPassword.emailPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              leftIcon={images.icons.mail}
              editable={!isLoading}
              value={values.email}
              onBlur={handleBlur('email')}
              onChangeText={handleChange('email')}
              error={touched.email ? errors.email : errors.email}
            />

            <Button
              weight="bold"
              size={16}
              text={t('forgotPassword.continue')}
              onPress={handleSubmit}
              isLoading={isLoading}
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
                style={styles.forget}>
                {t('verificationCode.backToLogin')}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default ForgotPassword;
