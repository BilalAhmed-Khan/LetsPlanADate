import React, { useState, useMemo } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { images } from '../../Assets/Images';
import { styles } from './styles';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import PhoneNumberTextInput from '../../Components/Phone';
import Dropdown from '../../Components/DropDown';
import Row from '../../Components/Row';
import { ToggleButton } from '../../Components/ToggleButton';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';
import { useSignupMutation } from '../../Redux/Apis/Auth';
import { Formik } from 'formik';
import ImagePicker from 'react-native-image-crop-picker';
import { useTranslation } from 'react-i18next';
import { signupValidation } from '../../Utils/validators';
import { changeAppLanguage } from '../../i18n/changeAppLanguage';

type DropdownItem = {
  id: string;
  title: string;
  style: object;
};

const Signup = () => {
  const { t } = useTranslation(['auth', 'profile']);
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [signUp, { isLoading }] = useSignupMutation();

  const Language: DropdownItem[] = useMemo(
    () => [
      { id: 'en', title: t('profile:appLanguage.en'), style: {} },
      { id: 'es', title: t('profile:appLanguage.es'), style: {} },
      { id: 'ar', title: t('profile:appLanguage.ar'), style: {} },
      { id: 'tr', title: t('profile:appLanguage.tr'), style: {} },
    ],
    [t],
  );

  const handleSignUp = async (values: any) => {
    console.log('signup values:', values);

    const formData = new FormData();
    formData.append('full_name', values.fullname);
    formData.append('email', values.email);
    formData.append('phone', values.phone);
    formData.append('country_code', values.countryCode);
    formData.append('dial_code', values.dialCode);
    formData.append('password', values.password);
    formData.append('password_confirmation', values.confirmPassword);
    formData.append('referral_code', values.referalcode);
    formData.append('affiliate_referrel_code', values.affiliateCode);
    formData.append('language', values.language?.title ?? '');

    if (values.image) {
      formData.append('image', {
        uri: values.image.uri,
        type: values.image.type || 'image/jpeg',
        name: values.image.name || `profile_${Date.now()}.jpg`,
      });
    }

    const response = await signUp(formData);

    if (response?.data?.status) {
      setDialogVisible(true);
    } else {
      console.log('Signup failed:', response);
    }
  };

  const pickImage = async (setFieldValue: any) => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
      });

      setFieldValue('image', {
        name: image.filename,
        type: image.mime,
        uri: image.path,
      });
    } catch (err) {
      console.log('Image pick cancelled:', err);
    }
  };

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '20%' }} scroll>
      <Header
        heading={t('signup.title')}
        subheading={t('signup.subheading')}
      />

      <Formik
        initialValues={{
          fullname: '',
          email: '',
          phone: '',
          dialCode: '1',
          countryCode: 'US',
          password: '',
          confirmPassword: '',
          language: null,
          referalcode: '',
          affiliateCode: '',
          terms: false,
          image: null,
        }}
        validationSchema={signupValidation}
        onSubmit={handleSignUp}>
        {({
          values,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
          touched,
          errors,
          submitCount,
        }) => (
          <>
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <TouchableOpacity onPress={() => pickImage(setFieldValue)}>
                {values.image ? (
                  <Image
                    source={{ uri: values?.image?.uri }}
                    style={styles.image}
                  />
                ) : (
                  <Image source={images.icons.blur} style={styles.image} />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cameraWrapper}
                onPress={() => pickImage(setFieldValue)}>
                <Image source={images.icons.camera} style={styles.camera} />
              </TouchableOpacity>
              {(touched.image || submitCount > 0) && errors.image && (
                <Text style={{ color: 'red', fontSize: 12 }}>{errors.image}</Text>
              )}
            </View>

            <InputField
              returnKeyType="next"
              name="fullname"
              label={t('signup.fullName')}
              placeholder={t('signup.fullNamePlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              value={values.fullname}
              onBlur={handleBlur('fullname')}
              onChangeText={handleChange('fullname')}
              error={errors.fullname}
            />

            <InputField
              returnKeyType="next"
              name="email"
              label={t('signup.email')}
              keyboardType='email-address'
              placeholder={t('signup.emailPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              value={values.email}
              onBlur={handleBlur('email')}
              onChangeText={handleChange('email')}
              error={errors.email}
            />

            <PhoneNumberTextInput
              label={t('signup.phoneNumber')}
              value={values.phone}
              onChangeText={text => setFieldValue('phone', text)}
              onChangeCountry={(countryCode, dialCode) => {
                setFieldValue('countryCode', countryCode);
                setFieldValue('dialCode', dialCode);
              }}
              onBlur={handleBlur('phone')}
              error={errors.phone}
            />

            <InputField
              returnKeyType="next"
              name="password"
              label={t('signup.password')}
              placeholder={t('signup.passwordPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              value={values.password}
              onBlur={handleBlur('password')}
              onChangeText={handleChange('password')}
              error={errors.password}
            />

            <InputField
              returnKeyType="next"
              name="confirmPassword"
              label={t('signup.confirmPassword')}
              placeholder={t('signup.confirmPasswordPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              required
              secureTextEntry
              value={values.confirmPassword}
              onBlur={handleBlur('confirmPassword')}
              onChangeText={handleChange('confirmPassword')}
              error={errors.confirmPassword}
            />

            <Dropdown
              labelStyle={{ marginLeft: widthPixel(35) }}
              label={t('signup.selectLanguage')}
              required
              items={Language}
              selectedItem={values.language}
              onItemSelect={item => {
                changeAppLanguage(String(item.id));
                setFieldValue('language', item);
              }}
              placeholder={t('signup.selectLanguagePlaceholder')}
              style={{
                marginRight: vh * 3,
                width: widthPixel(340),
                height: heightPixel(60),
              }}
              error={errors.language}
            />

            <InputField
              returnKeyType="next"
              name="referalcode"
              label={t('signup.referralCode')}
              placeholder={t('signup.referralCodePlaceholder')}
              placeholderTextColor={colors.darkBlue}
              value={values.referalcode}
              onBlur={handleBlur('referalcode')}
              onChangeText={handleChange('referalcode')}
            />

            <InputField
              returnKeyType="done"
              name="affiliateCode"
              label={t('signup.affiliateCode')}
              placeholder={t('signup.affiliateCodePlaceholder')}
              placeholderTextColor={colors.darkBlue}
              value={values.affiliateCode}
              onBlur={handleBlur('affiliateCode')}
              onChangeText={handleChange('affiliateCode')}
            />

            <Row justify="space-evenly">
              <View style={styles.assetStyle}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <ToggleButton
                    check={values.terms}
                    setCheck={val => setFieldValue('terms', val)}
                  />
                  <TouchableOpacity>
                    <Text
                      size={13}
                      style={styles.rememberText}
                      family="JosefinSans">
                      {t('signup.termsAgree')}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Row>
            {touched.terms && errors.terms && (
              <Text
                size={12}
                style={{
                  color: colors.red,
                  alignSelf: 'flex-start',
                  marginBottom: vh * 2,
                }}>
                {errors.terms}
              </Text>
            )}

            <Button
              text={t('signup.signUp')}
              onPress={handleSubmit}
              isLoading={isLoading}
            />

            <Row>
              <Text size={14} weight="medium">
                {t('signup.alreadyHaveAccount')}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  navigate('Login');
                }}>
                <Text size={14} weight="bold" style={styles.login}>
                  {t('signup.login')}
                </Text>
              </TouchableOpacity>
            </Row>
          </>
        )}
      </Formik>

      <DialogBox
        visible={isDialogVisible}
        onClose={() => {
          setDialogVisible(false);
          navigate('UsernameScreen');
        }}
        heading={t('signup.successTitle')}
        subheading={t('signup.successMessage')}
        status="correct"
      />
    </AppWrapper>
  );
};

export default Signup;
