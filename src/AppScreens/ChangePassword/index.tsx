import {useState} from 'react';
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

const ChangePasswordSchema = Yup.object().shape({
  currentPassword: Yup.string()
    .trim()
    .required('Current password is required'),
  newPassword: Yup.string()
    .trim()
    .min(8, 'Password must be at least 8 characters')
    .required('New password is required'),
  confirmPassword: Yup.string()
    .trim()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required('Password confirmation is required'),
});
    
const ChangePassword = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [dialogStatus, setDialogStatus] = useState<'correct' | 'warning'>('correct');
  const [dialogHeading, setDialogHeading] = useState('');
  const [dialogSubheading, setDialogSubheading] = useState('');
  const [changePassword, { isLoading }] = useChangePasswordMutation();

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
          'Failed to change password. Please try again.';
        setDialogHeading('Error');
        setDialogSubheading(errorMessage);
        setDialogStatus('warning');
        setDialogVisible(true);
      } else if (response?.data?.status) {
        // Success
        setDialogHeading('Successful');
        setDialogSubheading('Password has been updated successfully!');
        setDialogStatus('correct');
        setDialogVisible(true);
      } else {
        // Unexpected response
        setDialogHeading('Error');
        setDialogSubheading('An unexpected error occurred. Please try again.');
        setDialogStatus('warning');
        setDialogVisible(true);
      }
    } catch (error: any) {
      // Handle network or other errors
      const errorMessage = error?.message || 'Failed to change password. Please try again.';
      setDialogHeading('Error');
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
              label="Current Password"
              placeholder="Enter current password"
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
              label="New Password"
              placeholder="Enter new password"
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
              label="Confirm Password"
              placeholder="Confirm password"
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
              text="Update"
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
