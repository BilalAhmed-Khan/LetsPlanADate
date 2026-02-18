import React, {useCallback, useMemo, useState} from 'react';
import {FlatList} from 'react-native';
import PaymentCard from '../../Components/Paymentcard';
import {DeleteModal} from '../../Components/Popups/DeleteModal';
import {DialogBox} from '../../Components/Popups/DialogBox';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {widthPixel, vh} from '../../Utils/helpers';
import {navigate} from '../../Utils/navigation';
import {useFocusEffect} from '@react-navigation/native';
import {
  useGetUserProfileQuery,
  useLazyApplyForAffiliateQuery,
  userApi,
} from '../../Redux/Apis/User';
import useAppDispatch from '../../Hooks/useAppDispatch';
import {logOut} from '../../Redux/Slice/AuthSlice';
import {useLogoutMutation} from '../../Redux/Apis/Auth';
import {AppLanguageModal} from '../../Components/Popups/AppLanguageModal';
import {useTranslation} from 'react-i18next';

const Setting = () => {
  const {t} = useTranslation('profile');
  const dispatch = useAppDispatch();
  const {data: profileData, refetch: refetchProfile} = useGetUserProfileQuery();
  const [appLanguageModalVisible, setAppLanguageModalVisible] = useState(false);
  const [triggerLogout, {isLoading: isLoggingOut}] = useLogoutMutation();
  const [triggerDeactivateAccount, {isLoading: isDeactivatingAccount}] =
    userApi.useLazyDeactivateAccountQuery();
  const [triggerDeleteAccount, {isLoading: isDeletingAccount}] =
    userApi.useLazyDeleteAccountQuery();
  const [visibleModal, setVisibleModal] = useState<
    | 'confirm'
    | 'success'
    | 'cancel'
    | 'affiliateWarning'
    | 'affiliateSuccess'
    | 'affiliatecancel'
    | 'BoostSuccess'
    | 'Deletecancel'
    | 'Deletesuccess'
    | 'logoutWarning'
    | 'DeleteModal'
    | 'DeactivateModal'
    | null
  >(null);
  const [affiliateStatus, setAffiliateStatus] = useState<string | null>(null);
  const [affiliateMessage, setAffiliateMessage] = useState<string | null>(null);
  const [deactivateMessage, setDeactivateMessage] = useState<string | null>(null);
  const [deleteMessage, setDeleteMessage] = useState<string | null>(null);
  const [triggerApplyAffiliate, {isFetching: isApplyingAffiliate}] =
    useLazyApplyForAffiliateQuery();

  const isProfileBoosted = Boolean(
    (profileData as any)?.data?.is_boost ?? (profileData as any)?.is_boost,
  );

  const cardData = useMemo(
    () => [
      {id: 'appLanguage', txt: t('settings.cards.appLanguage')},
      {id: 'boostProfile', txt: t('settings.cards.boostProfile')},
      {id: 'becomeAffiliate', txt: t('settings.cards.becomeAffiliate')},
      {id: 'whoCanViewProfile', txt: t('settings.cards.whoCanViewProfile')},
      {id: 'messageControl', txt: t('settings.cards.messageControl')},
      {id: 'verifyProfile', txt: t('settings.cards.verifyProfile')},
      {id: 'helpCenter', txt: t('settings.cards.helpCenter')},
      {id: 'deactivateAccount', txt: t('settings.cards.deactivateAccount')},
      {
        id: 'deleteAccount',
        txt: t('settings.cards.deleteAccount'),
        isDanger: true,
      },
      {id: 'logout', txt: t('settings.cards.logout'), isDanger: true},
    ],
    [t],
  );

  // Always refresh profile whenever Settings screen comes into focus
  useFocusEffect(
    useCallback(() => {
      refetchProfile();
    }, [refetchProfile]),
  );

  const handleCardPress = (item: {
    id: string;
    txt: string;
    isDanger?: boolean;
  }) => {
    switch (item.id) {
      case 'appLanguage':
        setAppLanguageModalVisible(true);
        break;
      case 'deactivateAccount':
        setVisibleModal('DeactivateModal');
        break;
      case 'becomeAffiliate':
        setVisibleModal('affiliateWarning');
        break;
      case 'boostProfile':
        if (isProfileBoosted) {
          setVisibleModal('BoostSuccess');
        } else {
          setVisibleModal('affiliatecancel');
        }
        break;
      case 'deleteAccount':
        setVisibleModal('DeleteModal');
        break;
      case 'logout':
        setVisibleModal('logoutWarning');
        break;
      case 'verifyProfile':
        navigate('VerifyYourProfile');
        break;
      case 'helpCenter':
        navigate('HelpCenter');
        break;
      case 'whoCanViewProfile':
        navigate('HideProfile');
        break;
      case 'messageControl':
        navigate('MessageControl');
        break;
      default:
        console.log(`Pressed: ${item.txt}`);
    }
  };

  const renderItem = ({
    item,
  }: {
    item: {id: string; txt: string; isDanger?: boolean};
  }) => (
    <PaymentCard
      txt={item.txt}
      onPress={() => handleCardPress(item)}
      container={{
        backgroundColor: item.isDanger ? '#F44336' : '#fff',
      }}
      textStyle={{
        color: item.isDanger ? '#fff' : '#000',
      }}
      iconStyle={{
        tintColor: item.isDanger ? '#fff' : '#000',
      }}
    />
  );

  return (
    <AppWrapper
      contentContainerStyle={{paddingTop: '2%', paddingBottom: widthPixel(90)}}
      scroll={false}>
      <FlatList
        data={cardData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={{width: '100%'}}
        contentContainerStyle={{paddingBottom: 90}}
        showsVerticalScrollIndicator={false}
      />

      <DialogBox
        visible={visibleModal === 'confirm'}
        status="warning"
        heading={t('settings.deactivate.confirm.heading')}
        subheading={t('settings.deactivate.confirm.subheading')}
        onClose={() => setVisibleModal(null)}
        containerStyle={{height: vh * 65}}
        button={[
          {
            text: t('settings.buttons.yes'),
            onPress: async () => {
              try {
                const response: any = await triggerDeactivateAccount().unwrap();
                // Extract message from API response
                const messageFromApi = response?.message || response?.data?.message || 'Account deactivated successfully';
                setDeactivateMessage(messageFromApi);
                setVisibleModal('success');
              } catch (error) {
                // Optionally handle error (e.g., show a toast or keep dialog open)
                // For now, we simply keep the confirmation dialog visible.
                console.log('Failed to deactivate account', error);
              }
            },
            isLoading: isDeactivatingAccount,
          },
          {
            text: t('settings.buttons.no'),
            onPress: () => setVisibleModal('cancel'),
            isLoading: false,
          },
        ]}
      />

      <DialogBox
        visible={visibleModal === 'success'}
        status="correct"
        heading={t('settings.deactivate.success.heading')}
        subheading={
          deactivateMessage || t('settings.deactivate.success.fallbackMessage')
        }
        onClose={() => {
          setVisibleModal(null);
          setDeactivateMessage(null);
        }}
        button={[
          {
            text: t('settings.buttons.ok'),
            onPress: () => {
              setVisibleModal(null);
              setDeactivateMessage(null);
            },
          },
        ]}
      />

      <DialogBox
        visible={visibleModal === 'cancel'}
        status="warning"
        heading={t('settings.deactivate.cancel.heading')}
        subheading={t('settings.deactivate.cancel.subheading')}
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: t('settings.buttons.ok'),
            onPress: () => setVisibleModal(null),
          },
        ]}
      />

      <DialogBox
        visible={visibleModal === 'affiliateWarning'}
        status="warning"
        heading={t('settings.affiliate.confirm.heading')}
        subheading={t('settings.affiliate.confirm.subheading')}
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: t('settings.buttons.yes'),
            onPress: async () => {
              try {
                const response: any = await triggerApplyAffiliate().unwrap();
                // Check if request is pending
                if (response?.data?.status === true && response?.data?.data?.status === 'pending') {
                  setAffiliateMessage('your request is pending');
                } else {
                  // Extract message from data.message (handles both response.data.message and response.data.data.message)
                  const messageFromApi = response?.data?.message || response?.data?.data?.message || response?.message || null;
                  setAffiliateMessage(messageFromApi);
                }
                setAffiliateStatus(response?.data?.status || '');
                setVisibleModal('affiliateSuccess');
              } catch (e) {
                setAffiliateStatus('failed');
                // Try to extract message from error response shape
                const err: any = e as any;
                const messageFromError = err?.data?.data?.message || err?.data?.message || err?.message || 'Request failed';
                setAffiliateMessage(messageFromError);
                setVisibleModal('affiliateSuccess');
              }
            },
            isLoading: isApplyingAffiliate,
          },
          {
            text: t('settings.buttons.no'),
            onPress: () => setVisibleModal(null),
          },
        ]}
      />

      <DialogBox
        visible={visibleModal === 'affiliateSuccess'}
        status="correct"
        heading={t('settings.affiliate.success.heading')}
        subheading={affiliateMessage || ''}
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: t('settings.buttons.ok'),
            onPress: () => {
              setVisibleModal(null);
              setAffiliateStatus(null);
              setAffiliateMessage(null);
            },
          },
        ]}
      />
      <DialogBox
        visible={visibleModal === 'affiliatecancel'}
        status="warning"
        subheading={t('settings.boost.confirm.subheading')}
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: t('settings.buttons.yes'),
            onPress: () => {
              setVisibleModal(null);
              navigate('PaymentDetails', {boost: true});
            },
            // setVisibleModal('BoostSuccess'),
          },
          {
            text: t('settings.buttons.no'),
            onPress: () => setVisibleModal(null),
            isLoading: false,
          },
        ]}
      />
      <DialogBox
        visible={visibleModal === 'BoostSuccess'}
        status="correct"
        heading={t('settings.boost.success.heading')}
        subheading={t('settings.boost.success.subheading')}
        onClose={() => setVisibleModal(null)}
      />
      <DialogBox
        visible={visibleModal === 'Deletecancel'}
        status="warning"
        heading={t('settings.delete.confirm.heading')}
        subheading={t('settings.delete.confirm.subheading')}
        onClose={() => setVisibleModal(null)}
        containerStyle={{height: vh * 60}}
        button={[
          {
            text: 'Yes',
            onPress: async () => {
              try {
                const response: any = await triggerDeleteAccount().unwrap();
                // Extract message from API response
                const messageFromApi = response?.message || response?.data?.message || 'Account deleted successfully';
                setDeleteMessage(messageFromApi);
                setVisibleModal('Deletesuccess');
              } catch (error) {
                // Optionally handle error (e.g., show a toast or keep dialog open)
                // For now, we simply keep the confirmation dialog visible.
                console.log('Failed to delete account', error);
              }
            },
            isLoading: isDeletingAccount,
          },
          {
            text: 'No',
            onPress: () => setVisibleModal(null),
            isLoading: false,
          },
        ]}
      />
      <DialogBox
        visible={visibleModal === 'Deletesuccess'}
        status="correct"
        heading={t('settings.delete.success.heading')}
        subheading={
          deleteMessage || t('settings.delete.success.fallbackMessage')
        }
        onClose={() => {
          setVisibleModal(null);
          setDeleteMessage(null);
        }}
        button={[
          {
            text: t('settings.buttons.ok'),
            onPress: () => {
              setVisibleModal(null);
              setDeleteMessage(null);
            },
          },
        ]}
      />
      <DialogBox
        visible={visibleModal === 'logoutWarning'}
        status="warning"
        heading={t('settings.logout.confirm.heading')}
        subheading={t('settings.logout.confirm.subheading')}
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: t('settings.buttons.yes'),
            onPress: async () => {
              try {
                await triggerLogout(undefined).unwrap();
                setVisibleModal(null);
                dispatch(logOut());
              } catch (error) {
                // Even if API call fails, logout locally
                setVisibleModal(null);
                dispatch(logOut());
              }
            },
            isLoading: isLoggingOut,
          },
          {
            text: t('settings.buttons.no'),
            onPress: () => setVisibleModal(null),
            isLoading: false,
          },
        ]}
      />

      <DeleteModal
        visible={visibleModal === 'DeleteModal'}
        onClose={() => setVisibleModal(null)}
        heading={t('settings.delete.reason.heading')}
        subheading=""
        onPress={() => {
          setVisibleModal('Deletecancel'); // After DeleteModal, show confirm DialogBox
        }}
      />
      <DeleteModal
        visible={visibleModal === 'DeactivateModal'}
        onClose={() => setVisibleModal(null)}
        heading={t('settings.deactivate.reason.heading')}
        subheading=""
        onPress={() => {
          setVisibleModal('confirm'); // After DeleteModal, show confirm DialogBox
        }}
      />
      <AppLanguageModal
        visible={appLanguageModalVisible}
        onClose={() => setAppLanguageModalVisible(false)}
      />
    </AppWrapper>
  );
};

export default Setting;
