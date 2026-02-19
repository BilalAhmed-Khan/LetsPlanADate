import {useState, useMemo} from 'react';
import Button from '../../Components/Button';
import InputField from '../../Components/InputField';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {View} from 'react-native';
import {goBack} from '../../Utils/navigation';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import styles from './styles';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useChangePasswordMutation } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';

const ChangePassword = () => {
  const { t } = useTranslation('profile');
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [dialogStatus, setDialogStatus] = useState<'correct' | 'warning'>('correct');
  const [dialogHeading, setDialogHeading] = useState('');
  const [dialogSubheading, setDialogSubheading] = useState('');
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const ChangePasswordSchema = useMemo(() => Yup.object().shape({
    currentPassword: Yup.string()
      .trim()
      .required(t('changePassword.validation.currentRequired')),
    newPassword: Yup.string()
      .trim()
      .min(8, t('changePassword.validation.minLength'))
      .required(t('changePassword.validation.newRequired')),
    confirmPassword: Yup.string()
      .trim()
      .oneOf([Yup.ref('newPassword')], t('changePassword.validation.passwordsMatch'))
      .required(t('changePassword.validation.confirmRequired')),
  }), [t]);

  const handleChangePassword = async (values: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => {
    try {
      const formData = new FormData();
      formData.append('current_password', values.currentPassword);
      formData.append('password', values.newPassword);
      formData.append('password_confirmation', values.confirmPassword);

      const response: any = await changePassword(formData);

      if (response?.error) {
        // Handle API error
        const errorMessage = 
          response?.error?.data?.message || 
          response?.error?.data?.data?.message ||
          t('changePassword.failedMessage');
        setDialogHeading(t('changePassword.error'));
        setDialogSubheading(errorMessage);
        setDialogStatus('warning');
        setDialogVisible(true);
      } else if (response?.data?.status) {
        // Success
        setDialogHeading(t('changePassword.successful'));
        setDialogSubheading(t('changePassword.successMessage'));
        setDialogStatus('correct');
        setDialogVisible(true);
      } else {
        // Unexpected response
        setDialogHeading(t('changePassword.error'));
        setDialogSubheading(t('changePassword.unexpectedError'));
        setDialogStatus('warning');
        setDialogVisible(true);
      }
    } catch (error: any) {
      // Handle network or other errors
      const errorMessage = error?.message || t('changePassword.failedMessage');
      setDialogHeading(t('changePassword.error'));
      setDialogSubheading(errorMessage);
      setDialogStatus('warning');
      setDialogVisible(true);
    }
  };

  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '2%'}}>
      <Formik
        initialValues={{
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        }}
        validationSchema={ChangePasswordSchema}
        onSubmit={handleChangePassword}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View style={styles.container}>
            <InputField
              returnKeyType="next"
              name="currentPassword"
              label={t('changePassword.currentPassword')}
              placeholder={t('changePassword.placeholderCurrent')}
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              value={values.currentPassword}
              onChangeText={handleChange('currentPassword')}
              onBlur={handleBlur('currentPassword')}
              error={touched.currentPassword && errors.currentPassword ? errors.currentPassword : ''}
              editable={!isLoading}
            />
            <InputField
              returnKeyType="next"
              name="newPassword"
              label={t('changePassword.newPassword')}
              placeholder={t('changePassword.placeholderNew')}
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              value={values.newPassword}
              onChangeText={handleChange('newPassword')}
              onBlur={handleBlur('newPassword')}
              error={touched.newPassword && errors.newPassword ? errors.newPassword : ''}
              editable={!isLoading}
            />
            <InputField
              returnKeyType="done"
              name="confirmPassword"
              label={t('changePassword.confirmPassword')}
              placeholder={t('changePassword.placeholderConfirm')}
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              onBlur={handleBlur('confirmPassword')}
              error={touched.confirmPassword && errors.confirmPassword ? errors.confirmPassword : ''}
              editable={!isLoading}
            />
            <DialogBox
              visible={isDialogVisible}
              onClose={() => {
                setDialogVisible(false);
                if (dialogStatus === 'correct') {
                  goBack();
                }
              }}
              heading={dialogHeading}
              subheading={dialogSubheading}
              status={dialogStatus}
            />
            <Button
              text={t('changePassword.update')}
              style={{width:widthPixel(343),marginTop:heightPixel(40)}}
              onPress={handleSubmit}
              isLoading={isLoading}
              disabled={isLoading}
            />
          </View>
        )}
      </Formik>
    </AppWrapper>
  );
};
export default ChangePassword;
