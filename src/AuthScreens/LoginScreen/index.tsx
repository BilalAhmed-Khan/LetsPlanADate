import { ScrollView, TouchableOpacity, View } from 'react-native';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { styles } from './styles';
import { ToggleButton } from '../../Components/ToggleButton';
import { useState } from 'react';
import { Formik } from 'formik';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import { navigate } from '../../Utils/navigation';
import { heightPixel } from '../../Utils/helpers';
import React from 'react';
import { loginValidation } from '../../Utils/validators';
import { useLoginMutation } from '../../Redux/Apis/Auth';
import useAppDispatch from '../../Hooks/useAppDispatch';
import {
  getRememberedCredetials,
  rememberCredentials,
} from '../../Redux/Slice/AuthSlice';
import useAppSelector from '../../Hooks/useAppSelector';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { useTranslation } from 'react-i18next';
import Dropdown from '../../Components/DropDown';
import { changeAppLanguage } from '../../i18n/changeAppLanguage';

const APP_LANGUAGE_OPTIONS = [
  { id: 'en', title: 'English', style: {} as const },
  { id: 'es', title: 'Spanish', style: {} as const },
  { id: 'ar', title: 'Arabic', style: {} as const },
  { id: 'tr', title: 'Turkish', style: {} as const },
];

const LoginScreen = () => {
  const { t, i18n } = useTranslation('auth');
  const dispatch = useAppDispatch();
  const rememberedCredentials = useAppSelector(getRememberedCredetials);

  const selectedAppLanguage =
    APP_LANGUAGE_OPTIONS.find((o) => o.id === i18n.language) ??
    APP_LANGUAGE_OPTIONS[0];

  const [check, setCheck] = useState(
    rememberedCredentials?.isRemembered || false,
  );
  const [login, { isLoading }] = useLoginMutation();
  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [errorModalMessage, setErrorModalMessage] = useState('');

  const getLoginErrorMessage = (err: any): string => {
    if (!err) return t('login.invalidCredentials');
    const d = err?.data;
    if (d) {
      return (
        d?.message ||
        d?.error ||
        d?.data?.message ||
        d?.data?.error ||
        d?.errors?.message ||
        (typeof d === 'string' ? d : '')
      );
    }
    if (err?.status === 'FETCH_ERROR') {
      return err?.error || t('login.networkError');
    }
    if (err?.status === 401) return t('login.invalidCredentials');
    if (err?.message) return err.message;
    return t('login.invalidCredentials');
  };

  const onLogin = async (values: { email: string; password: string }) => {
    if (check)
      dispatch(
        rememberCredentials({
          isRemembered: true,
          email: values?.email,
          password: values?.password,
        }),
      );
    else
      dispatch(
        rememberCredentials({ isRemembered: false, email: '', password: '' }),
      );

    const response = await login(values);

    if ('error' in response) {
      setErrorModalMessage(getLoginErrorMessage((response as any).error));
      setErrorModalVisible(true);
    }
  };

  return (
  <AppWrapper contentContainerStyle={{ paddingTop: '27%' }}>
      <Header
        heading={t('login.title')}
        subheading={t('login.subheading')}
      />

      {/* Testing only: switch app language from Login screen */}
      {__DEV__ && (
        <View style={{ width: '100%', marginBottom: heightPixel(16) }}>
          <Text size={12} family="JosefinSans" style={{ marginBottom: 4 }} color={colors.darkBlue}>
            App language (testing only)
          </Text>
          <Dropdown
            label=""
            placeholder="Select language"
            items={APP_LANGUAGE_OPTIONS}
            selectedItem={selectedAppLanguage}
            onItemSelect={(item) => changeAppLanguage(String(item.id))}
            style={{ width: '100%' }}
          />
        </View>
      )}

      {/* Testing only: quick navigation to onboarding flow screens */}
      {__DEV__ && (
        <View style={{ width: '100%', marginBottom: heightPixel(16) }}>
          <Text
            size={12}
            family="JosefinSans"
            style={{ marginBottom: 4 }}
            color={colors.darkBlue}>
            Onboarding test navigation (dev only)
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 4 }}>
            {[
              { label: 'Username', route: 'UsernameScreen' },
              { label: 'DOB', route: 'DateofBirth' },
              { label: 'Gender', route: 'GenderScreen' },
              { label: 'Gender Pref', route: 'GenderPrefrence' },
              { label: 'Distance', route: 'DistancePrefernce' },
              { label: 'About Me', route: 'AboutMe' },
              { label: 'Options', route: 'OptionsScreen' },
              { label: 'Relationship', route: 'RelationshipScreen' },
              { label: 'Hobbies', route: 'HobbiesScreen' },
              { label: 'Lifestyle', route: 'LifeStyleScreen' },
              { label: 'Pictures', route: 'RecentPictures' },
              { label: 'Videos', route: 'AddVideos' },
              { label: 'Voice Intro', route: 'VoiceRecorder' },
              { label: 'Intro Player', route: 'IntroductionPlayer' },
              { label: 'Location', route: 'PrimaryLocation' },
            ].map(item => (
              <TouchableOpacity
                key={item.route}
                disabled={isLoading}
                onPress={() => navigate(item.route as never)}
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: colors.orange,
                  marginRight: 8,
                  backgroundColor: 'rgba(255, 165, 0, 0.08)',
                }}>
                <Text size={11} family="PlusJakartaSans" style={{ color: colors.orange }}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      <Formik
        initialValues={{
          email: rememberedCredentials?.email || '',
          password: rememberedCredentials?.password || '',
        }}
        validationSchema={loginValidation}
        onSubmit={onLogin}>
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
              label={t('login.emailLabel')}
              placeholder={t('login.emailPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              editable={!isLoading}
              leftIcon={images.icons.mail}
              keyboardType="email-address"
              value={values.email}
              onBlur={handleBlur('email')}
              onChangeText={handleChange('email')}
              error={touched.email ? errors.email : errors.email}
            />
            <InputField
              returnKeyType="done"
              name="password"
              label={t('login.passwordLabel')}
              placeholder={t('login.passwordPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              editable={!isLoading}
              secureTextEntry
              leftIcon={images.icons.lock}
              value={values.password}
              onBlur={handleBlur('password')}
              onChangeText={handleChange('password')}
              error={touched.password ? errors.password : errors.password}
            />
            <Row justify="space-between" style={{ width: '100%' }}>
              {/* <View style={styles.assetStyle}> */}
              <Row>
                <ToggleButton
                  disabled={isLoading}
                  check={check}
                  setCheck={setCheck}
                />

                <Text style={styles.rememberText} family="JosefinSans">
                  {t('login.rememberMe')}
                </Text>
                {/* </View> */}
              </Row>
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => {
                  navigate('ForgotPassword');
                }}>
                <Text
                  family="JosefinSans"
                  weight="semibold"
                  style={styles.forget}>
                  {t('login.forgotPassword')}
                </Text>
              </TouchableOpacity>
            </Row>
            <Button
              weight="bold"
              size={16}
              isLoading={isLoading}
              text={t('login.signIn')}
              onPress={handleSubmit}
            />
            <Row style={{ marginTop: heightPixel(210) }}>
              <Text>{t('login.noAccount')} </Text>
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => {
                  navigate('Signup');
                }}>
                <Text style={styles.forget2}>{t('login.signup')}</Text>
              </TouchableOpacity>
            </Row>
            {/* <TouchableOpacity
              disabled={isLoading}
              onPress={() => {
                navigate('RecentPictures');
              }}
              style={{
                marginTop: heightPixel(20),
                padding: 10,
                backgroundColor: colors.orange,
                borderRadius: 8,
                alignSelf: 'center',
              }}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>
                Test: Image Upload (Onboarding)
              </Text>
            </TouchableOpacity> */}
            <DialogBox
              visible={errorModalVisible}
              onClose={() => setErrorModalVisible(false)}
              heading={t('login.errorTitle')}
              subheading={errorModalMessage || t('login.somethingWrong')}
              status="warning"
            />
          </>
        )}
      </Formik>
    </AppWrapper>
  );
};

export default LoginScreen;
