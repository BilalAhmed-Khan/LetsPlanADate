import React, { FC, useLayoutEffect, useState, useEffect, useCallback } from 'react';
import { Image, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { images } from '../../Assets/Images';
import HomeCard from '../../Components/HomeCard';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { goBack, navigate } from '../../Utils/navigation';
import { styles } from './styles';
import { colors } from '../../Utils/color';
import { FiltersPopup, SearchFiltersPayload } from '../../Components/Popups/FiltersPopup';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { useSearchProfilesMutation, useGetSubscriptionLogsQuery, useGetUserProfileQuery } from '../../Redux/Apis/User';
import { IProfile } from '../../Interfaces';
import { useSelector } from 'react-redux';
import { RootState } from '../../Redux/Store';

const Homepage: FC<{ navigation: any }> = ({ navigation }) => {

  const [filtersShow , setFiltersShow] = useState(false)
  const [profiles, setProfiles] = useState<IProfile[]>([])
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMoreProfiles, setHasMoreProfiles] = useState(true)
  const [currentFilters, setCurrentFilters] = useState<SearchFiltersPayload>({})
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [hasSubscription, setHasSubscription] = useState<boolean | null>(null)
  const [showVerifyModal, setShowVerifyModal] = useState(false)
  const [hasDismissedVerifyModal, setHasDismissedVerifyModal] = useState<boolean | null>(null)

  const user = useSelector((state: RootState) => state.auth.user);
  const primaryLocation = user?.locations?.find((l: any) => l?.type === 'primary') || user?.locations?.[0];
  const userLocation =
    primaryLocation?.latitude != null && primaryLocation?.longitude != null
      ? { latitude: primaryLocation.latitude, longitude: primaryLocation.longitude }
      : undefined;

  const [searchProfiles, { isLoading, error }] = useSearchProfilesMutation()
  const { data: subscriptionLogsData, refetch: refetchSubscriptionLogs } = useGetSubscriptionLogsQuery()
  const { data: profileData, refetch: refetchProfile } = useGetUserProfileQuery(undefined, { refetchOnFocus: true })
  const isFocused = useIsFocused();

  const VERIFY_MODAL_DISMISSED_KEY = 'verify_profile_modal_dismissed';

  // Refetch when user arrives; load whether user has dismissed verify modal; hide modal on leave
  useFocusEffect(
    useCallback(() => {
      refetchSubscriptionLogs();
      refetchProfile();
      AsyncStorage.getItem(VERIFY_MODAL_DISMISSED_KEY).then((val) => {
        setHasDismissedVerifyModal(val === 'true');
      });
      return () => {
        setShowVerifyModal(false);
      };
    }, [refetchSubscriptionLogs, refetchProfile])
  );

  // Show verify profile modal only once: when on home, not verified, and user hasn't dismissed it
  useEffect(() => {
    if (!isFocused || hasDismissedVerifyModal !== false) return;
    if (profileData?.data) {
      const isVerified = profileData.data.is_verified ?? profileData.data.is_verfied;
      if (isVerified === 0 || isVerified === false) {
        setShowVerifyModal(true);
      }
    }
  }, [isFocused, profileData, hasDismissedVerifyModal]);

  useEffect(() => {
    fetchProfiles()
  }, [])

  useEffect(() => {
    // Check subscription status when subscription logs data is available
    if (subscriptionLogsData) {
      // Check for current_subscription flag in the response
      // If current_subscription is null or undefined, user doesn't have an active subscription
      const currentSubscription = subscriptionLogsData?.current_subscription;
      // User has subscription if current_subscription is not null and not undefined
      const hasActiveSubscription = currentSubscription !== null && currentSubscription !== undefined;
      setHasSubscription(hasActiveSubscription);
      console.log('Subscription status checked:', { currentSubscription, hasActiveSubscription });
    }
  }, [subscriptionLogsData])

  const fetchProfiles = async (page: number = 1, append: boolean = false, filters: SearchFiltersPayload = {}) => {
    try {
      // API expects { page, ...filters } where filters use DB payload structure (gender: { data }, age: { min, max }, etc.)
      const searchParams = {
        page,
        ...filters,
      };

      const response = await searchProfiles(searchParams).unwrap()
      if (response?.data) {
        if (append) {
          setProfiles(prev => [...prev, ...response.data])
        } else {
          setProfiles(response.data)
          setCurrentProfileIndex(0)
        }
        
        // Check if there are more pages
        setHasMoreProfiles(response.meta.current_page < response.meta.last_page)
        setCurrentPage(response.meta.current_page)
      }
    } catch (err) {
      console.log('Error fetching profiles:', err)
    }
  }

  const handleProfileAction = (action: 'like' | 'pass' | 'superlike') => {
    // Handle profile actions (like, pass, superlike)
    // Move to next profile
    if (currentProfileIndex < profiles.length - 1) {
      setCurrentProfileIndex(currentProfileIndex + 1)
    } else {
      // No more profiles in current batch, fetch more if available
      if (hasMoreProfiles) {
        fetchProfiles(currentPage + 1, true, currentFilters)
      } else {
        // No more profiles available, reset to first profile
        setCurrentProfileIndex(0)
      }
    }
  }

  // Function to refresh profiles when returning from ViewProfile
  const refreshProfiles = () => {
    if (profiles.length > 0 && !isLoading) {
      fetchProfiles(1, false, currentFilters);
    }
  };

  const handlePullToRefresh = async () => {
    if (isLoading || isRefreshing) {
      return;
    }

    setIsRefreshing(true);
    await fetchProfiles(1, false, currentFilters);
    setIsRefreshing(false);
  };

  const handleApplyFilters = (filters: SearchFiltersPayload) => {
    setCurrentFilters(filters);
    fetchProfiles(1, false, filters);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      // headerLeft: () => {
      //   return (
      //     <TouchableOpacity style={styles.icon_box} onPress={toggleDrawer}>
      //       <Image
      //         style={styles.icon}
      //         tintColor={colors.secondary}
      //         source={images.icons.icon}
      //       />
      //     </TouchableOpacity>
      //   );
      // },
      headerRight: () => {
        return (
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              style={[styles.right_icon_wrapper, styles.right_box]}
              onPress={() => navigate('Notifications')}>
              <Image
                source={images.icons.bell}
                style={styles.icon}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.right_icon_wrapper, styles.right_box]}
              onPress={() => setFiltersShow(true)}

            // onPress={() => navigate('Filter')}
            >
              <Image
                source={images.icons.filter}
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>
        )
      }
    });
  }, [navigation]);


  const currentProfile = profiles[currentProfileIndex]

  

  return (
    <>
      <AppWrapper
        scroll
        refreshing={isRefreshing}
        onRefresh={handlePullToRefresh}
      >
        <Row align='center' style={styles.secondaryHeader}>
          {/* <TouchableOpacity
            style={styles.backstyle}
            onPress={() => {
              goBack();
            }}>
            <Image source={images.icons.backbutton} style={styles.backbutton} />
          </TouchableOpacity> */}
          <Text
            family="JosefinSans"
            size={20}
            weight="semibold"
            style={styles.header}>
            Interact With Your Happiness
          </Text>
        </Row>
        
        {isLoading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
            <ActivityIndicator size="large" color={colors.orange} />
            <Text style={{ marginTop: 10 }}>Loading profiles...</Text>
          </View>
        ) : error ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
            <Text style={{ color: 'red', textAlign: 'center' }}>
              Error loading profiles. Please try again.
            </Text>
          </View>
        ) : currentProfile ? (
          <HomeCard 
            profile={currentProfile}
            onAction={handleProfileAction}
            onRefresh={refreshProfiles}
            hasSubscription={hasSubscription}
          />
        ) : (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
            <Text style={{ textAlign: 'center' }}>
              No profiles available at the moment.
            </Text>
          </View>
        )}
      </AppWrapper>

      <FiltersPopup
        visible={filtersShow}
        heading='Filters'
        status="correct"
        subheading="Customize your search preferences"
        onClose={() => setFiltersShow(false)}
        onApplyFilters={handleApplyFilters}
        userLocation={userLocation}
      />

      <DialogBox
        visible={showVerifyModal}
        onClose={() => {
          setShowVerifyModal(false);
          setHasDismissedVerifyModal(true);
          AsyncStorage.setItem(VERIFY_MODAL_DISMISSED_KEY, 'true').catch(() => {});
        }}
        heading="Verify your profile"
        subheading={'Take a minute to verify your identity today and show matches you\'re serious about making real connections.'}
        status="correct"
        button={[
          {
            text: 'Verify Profile',
            onPress: () => {
              setShowVerifyModal(false);
              setHasDismissedVerifyModal(true);
              AsyncStorage.setItem(VERIFY_MODAL_DISMISSED_KEY, 'true').catch(() => {});
              navigate('VerifyYourProfile');
            },
          },
        ]}
      />
    </>
  );
};
export default Homepage;
