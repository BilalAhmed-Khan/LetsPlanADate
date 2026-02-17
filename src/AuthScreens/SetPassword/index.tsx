import { TouchableOpacity, View } from 'react-native';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { styles } from './styles';
import { useState } from 'react';
import { Formik } from 'formik';
import Button from '../../Components/Button';
import { vh } from '../../Utils/helpers';
import { DialogBox } from '../../Components/Popups/DialogBox';
import Header from '../../Components/Header';
import { navigate } from '../../Utils/navigation';
import { recoverSchema } from '../../Utils/validators';
import { useResetPasswordMutation } from '../../Redux/Apis/Auth';
import { useTranslation } from 'react-i18next';

const SetPassword = ({ route }) => {
  const { t } = useTranslation('auth');
  const { email, token } = route?.params;

  const [isDialogVisible, setDialogVisible] = useState(false);

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const handleResetPassword = async (values: { password: string, password_confirmation: string }) => {
    try {
      const payload = new FormData();
      payload.append('email', email);
      payload.append('token', token);
      payload.append('password', values.password);
      payload.append('password_confirmation', values.password_confirmation);

      const response = await resetPassword(payload).unwrap();
      console.log('Reset Password Response:', response);
      if (response?.status) {
        setDialogVisible(true);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '27%' }}>
      <View style={{ alignSelf: 'flex-start' }}>
        <Header
          heading={t('setPassword.title')}
          subheading={t('setPassword.subheading')}
        />
      </View>
      <Formik
        validationSchema={recoverSchema}
        initialValues={{ password: '', password_confirmation: '' }}
        onSubmit={handleResetPassword}>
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
              name="password"
              label={t('setPassword.newPassword')}
              placeholder={t('setPassword.newPasswordPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              leftIcon={images.icons.lock}
              editable={!isLoading}
              value={values.password}
              onBlur={handleBlur('password')}
              onChangeText={handleChange('password')}
              error={
                touched.password ? errors.password : errors.password
              }
            />
            <InputField
              returnKeyType="done"
              name="password_confirmation"
              label={t('setPassword.confirmPassword')}
              placeholder={t('setPassword.confirmPasswordPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              leftIcon={images.icons.lock}
              editable={!isLoading}
              value={values.password_confirmation}
              onBlur={handleBlur('password_confirmation')}
              onChangeText={handleChange('password_confirmation')}
              error={
                touched.password_confirmation ? errors.password_confirmation : errors.password_confirmation
              }
            />

            <Button
              weight="bold"
              size={16}
              text={t('setPassword.update')}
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
                {t('setPassword.backToLogin')}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </Formik>
      <DialogBox
        visible={isDialogVisible}
        onClose={() => {
          setDialogVisible(false);
          navigate('Login');
        }}
        heading={t('setPassword.successTitle')}
        subheading={t('setPassword.successMessage')}
        status="correct"
      />
    </AppWrapper>
  );
};

export default SetPassword;
