import React, {useCallback, useState} from 'react';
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

const cardData = [
  {id: '0', txt: 'App Language'},
  {id: '1', txt: 'Boost Your Profile'},
  {id: '2', txt: 'Become An Affiliate'},
  {id: '3', txt: 'Who Can View My Profile'},
  {id: '4', txt: 'Message Control'},
  {id: '5', txt: 'Verify Your Profile'},
  {id: '6', txt: 'Help Center'},
  {id: '7', txt: 'Deactivate My Account'},
  {id: '8', txt: 'Delete My Account', isDanger: true},
  {id: '10', txt: 'Logout', isDanger: true},
];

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
    if (item.txt === 'App Language') {
      setAppLanguageModalVisible(true);
    } else if (item.txt === 'Deactivate My Account') {
      setVisibleModal('DeactivateModal'); // Show DeleteModal first
    } else if (item.txt === 'Become An Affiliate') {
      setVisibleModal('affiliateWarning');
    } else if (item.txt === 'Boost Your Profile') {
      if (isProfileBoosted) {
        setVisibleModal('BoostSuccess');
      } else {
        setVisibleModal('affiliatecancel');
      }
    } else if (item.txt === 'Delete My Account') {
      setVisibleModal('DeleteModal');
    } else if (item.txt === 'Logout') {
      setVisibleModal('logoutWarning');
    } else if (item.txt === 'Verify Your Profile') {
      navigate('VerifyYourProfile');
    } else if (item.txt === 'Help Center') {
      navigate('HelpCenter');
    } else if (item.txt === 'Who Can View My Profile') {
      navigate('HideProfile');
    } else if (item.txt === 'Message Control') {
      navigate('MessageControl');
    } else {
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
        heading="Deactivate Account"
        subheading="Deactivating your account will remove it from being visible to other users, but your profile and all other information will still be saved. You can just log back into the account when you are ready to reactivate it again. Are you sure you want to deactivate your account?"
        onClose={() => setVisibleModal(null)}
        containerStyle={{height: vh * 65}}
        button={[
          {
            text: 'Yes',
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
            text: 'No',
            onPress: () => setVisibleModal('cancel'),
            isLoading: false,
          },
        ]}
      />

      <DialogBox
        visible={visibleModal === 'success'}
        status="correct"
        heading="Successful"
        subheading={deactivateMessage || 'Account deactivated successfully!'}
        onClose={() => {
          setVisibleModal(null);
          setDeactivateMessage(null);
        }}
        button={[
          {
            text: 'Ok',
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
        heading="Action Cancelled"
        subheading="Deactivation was cancelled."
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: 'Ok',
            onPress: () => setVisibleModal(null),
          },
        ]}
      />

      <DialogBox
        visible={visibleModal === 'affiliateWarning'}
        status="warning"
        heading="Become An Affiliate"
        subheading="Are you sure you want to become an affiliate? "
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: 'Yes',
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
            text: 'No',
            onPress: () => setVisibleModal(null),
          },
        ]}
      />

      <DialogBox
        visible={visibleModal === 'affiliateSuccess'}
        status="correct"
        heading="Affiliate Request"
        subheading={affiliateMessage || ''}
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: 'Ok',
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
        subheading="Boost profile helps you elevate your profile to the top. If you click on Boost, it will be applied to your profile. Do you want to boost it now?"
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: 'Yes',
            onPress: () => {
              setVisibleModal(null);
              navigate('PaymentDetails', {boost: true});
            },
            // setVisibleModal('BoostSuccess'),
          },
          {
            text: 'No',
            onPress: () => setVisibleModal(null),
            isLoading: false,
          },
        ]}
      />
      <DialogBox
        visible={visibleModal === 'BoostSuccess'}
        status="correct"
        heading="Boost Successful"
        subheading="Your profile is now on Boost!"
        onClose={() => setVisibleModal(null)}
      />
      <DialogBox
        visible={visibleModal === 'Deletecancel'}
        status="warning"
        heading="Delete Account"
        subheading="Deleting the account is permanent and all of your profile information, messages, matches and everything else will be deleted. Are you sure you want to delete your account? "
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
        heading="Successful"
        subheading={deleteMessage || 'Account deleted successfully!'}
        onClose={() => {
          setVisibleModal(null);
          setDeleteMessage(null);
        }}
        button={[
          {
            text: 'Ok',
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
        heading="Logout"
        subheading="Are you sure you want to logout from your account?"
        onClose={() => setVisibleModal(null)}
        button={[
          {
            text: 'Yes',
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
            text: 'No',
            onPress: () => setVisibleModal(null),
            isLoading: false,
          },
        ]}
      />

      <DeleteModal
        visible={visibleModal === 'DeleteModal'}
        onClose={() => setVisibleModal(null)}
        heading="Tell Us Why You're Deleting Your Account"
        subheading=""
        onPress={() => {
          setVisibleModal('Deletecancel'); // After DeleteModal, show confirm DialogBox
        }}
      />
      <DeleteModal
        visible={visibleModal === 'DeactivateModal'}
        onClose={() => setVisibleModal(null)}
        heading="Tell Us Why You're Deactivating Your Account"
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
