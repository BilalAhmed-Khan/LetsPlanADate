import React, {useCallback, useEffect, useState} from 'react';
import {ActivityIndicator, Modal, View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import Row from '../../Components/Row';
import ToggleSwitch from 'toggle-switch-react-native';
import {
  useGetUserProfileQuery,
  useHideProfileToggleMutation,
} from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';
import {DialogBox} from '../../Components/Popups/DialogBox';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';
import {useTranslation} from 'react-i18next';

const HideProfile = () => {
  const {t} = useTranslation('profile');
  const [isProfileHidden, setIsProfileHidden] = useState(false);
  const {
    data: profileData,
    refetch: refetchProfile,
  } = useGetUserProfileQuery();
  const [hideProfileToggle, {isLoading}] = useHideProfileToggleMutation();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Load locally persisted state on mount so toggle stays on even if API
  // does not immediately return the latest value.
  useEffect(() => {
    const loadLocalState = async () => {
      try {
        const stored = await AsyncStorage.getItem('hide_profile_state');
        if (stored !== null) {
          setIsProfileHidden(stored === 'true');
        } else if (profileData) {
          const apiIsHidden =
            (profileData as any)?.data?.is_hide ??
            (profileData as any)?.is_hide;
          if (typeof apiIsHidden === 'boolean' || typeof apiIsHidden === 'number') {
            setIsProfileHidden(Boolean(apiIsHidden));
          }
        }
      } catch (e) {
        // If AsyncStorage fails, silently fall back to API value / default.
      }
    };
    loadLocalState();
  }, [profileData]);

  // Always refresh profile whenever HideProfile screen comes into focus
  useFocusEffect(
    useCallback(() => {
      refetchProfile();
    }, [refetchProfile]),
  );

  const handleToggle = async (isOn: boolean) => {
    try {
      const response = await hideProfileToggle().unwrap();
      const apiIsHidden =
        (response as any)?.data?.is_hide ?? (response as any)?.is_hide;
      const nextValue =
        typeof apiIsHidden === 'boolean' || typeof apiIsHidden === 'number'
          ? Boolean(apiIsHidden)
          : isOn;

      setIsProfileHidden(nextValue);
      // Persist locally so it survives navigation / app restarts even if the
      // profile endpoint does not expose this flag reliably.
      AsyncStorage.setItem('hide_profile_state', nextValue ? 'true' : 'false').catch(
        () => {},
      );
      // Always use a translated success message so the modal stays localized,
      // rather than a backend-provided (typically English) string.
      setSuccessMessage(t('hideProfile.success.fallbackMessage'));
      setShowSuccessModal(true);
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: t('hideProfile.toastError'),
      });
    }
  };

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
     
      <View style={styles.container}>
        <Row style={{width: '100%'}} align="flex-start">
          <Text
            family="PlusJakartaSans"
            size={14}
            style={{textAlign: 'left', lineHeight: 22, width: '88%'}}>
            {t('hideProfile.description')}
          </Text>
          <ToggleSwitch
            isOn={isProfileHidden}
            onColor="#413EC1"
            offColor="#C0C0C0"
            size="medium"
            disabled={isLoading}
            onToggle={handleToggle}
          />
        </Row>
      </View>

      {/* Midscreen Loader */}
      <Modal
        visible={isLoading}
        transparent
        animationType="fade"
        statusBarTranslucent>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: widthPixel(10),
              padding: widthPixel(30),
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: widthPixel(200),
              minHeight: heightPixel(120),
            }}>
            <ActivityIndicator size="large" color={colors.orange} />
            <Text
              family="PlusJakartaSans"
              size={16}
              weight="medium"
              style={{
                marginTop: heightPixel(15),
                textAlign: 'center',
                color: colors.darkBlack,
              }}>
              {t('hideProfile.loaderText')}
            </Text>
          </View>
        </View>
      </Modal>

      <DialogBox
        visible={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        heading={t('hideProfile.success.heading')}
        subheading={successMessage}
        status="correct"
        button={[
          {
            text: t('settings.buttons.ok'),
            onPress: () => setShowSuccessModal(false),
          },
        ]}
      />
    </AppWrapper>
  );
};

export default HideProfile;
