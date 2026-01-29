import React, { useEffect, useMemo, useRef, useState, FC } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { images } from '../../Assets/Images';
import Button from '../../Components/Button';
import PeopleComponent from '../../Components/PeopleComponent';
import Row from '../../Components/Row';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import Text from '../../Components/Text';
import { navigate } from '../../Utils/navigation';
import {
  useGetLikesMeQuery,
  useGetMyLikesQuery,
  useGetViewedMeQuery,
} from '../../Redux/Apis/User';

type TabKey = 'likesMe' | 'myLikes' | 'viewedMe';

// Helper function to format date to "time ago" format
const formatTimeAgo = (dateString: string): string => {
  if (!dateString) return 'Recently';
  
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) {
      return 'Just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
    } else if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} ${days === 1 ? 'day' : 'days'} ago`;
    } else if (diffInSeconds < 2592000) {
      const weeks = Math.floor(diffInSeconds / 604800);
      return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
    } else if (diffInSeconds < 31536000) {
      const months = Math.floor(diffInSeconds / 2592000);
      return `${months} ${months === 1 ? 'month' : 'months'} ago`;
    } else {
      const years = Math.floor(diffInSeconds / 31536000);
      return `${years} ${years === 1 ? 'year' : 'years'} ago`;
    }
  } catch (error) {
    return 'Recently';
  }
};

const SubscriptionFeature: FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('likesMe');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isTabSwitchLoading, setIsTabSwitchLoading] = useState(false);
  const tabSwitchTimeoutRef = useRef<any>(null);

  const {
    data: likesMeRes,
    isLoading: likesMeLoading,
    refetch: refetchLikesMe,
  } = useGetLikesMeQuery();
  const {
    data: myLikesRes,
    isLoading: myLikesLoading,
    refetch: refetchMyLikes,
  } = useGetMyLikesQuery();
  const {
    data: viewedMeRes,
    isLoading: viewedMeLoading,
    refetch: refetchViewedMe,
  } = useGetViewedMeQuery();

  const getDataForTab = useMemo(() => {
    const transform = (raw: any, isMyLikes: boolean = false, isViewedMe: boolean = false) => {
      if (!raw) {
        return [];
      }

      // Handle the API response structure: response.data is an array
      const list = Array.isArray(raw?.data) ? raw.data : raw;

      // Helper function to resolve image using item-level and profile-level fallbacks
      const getImageSource = (item: any, userData: any) => {
        // 1) Start from top-level item flags if present
        let imagePath: any =
          item?.image ||
          item?.profile_image ||
          item?.avatar ||
          item?.profile?.image;

        // 2) Then check user data fields (including profile)
        if (!imagePath) {
          imagePath =
            userData?.image ||
            userData?.avatar ||
            userData?.profile_image ||
            userData?.profile?.image;
        }

        // 3) Fallback to first image in arrays on item or userData
        if (!imagePath) {
          if (Array.isArray(item?.images) && item.images[0]) {
            const firstItemImg = item.images[0];
            imagePath =
              typeof firstItemImg === 'string'
                ? firstItemImg
                : firstItemImg?.path || firstItemImg?.url;
          } else if (Array.isArray(userData?.images) && userData.images[0]) {
            const firstUserImg = userData.images[0];
            imagePath =
              typeof firstUserImg === 'string'
                ? firstUserImg
                : firstUserImg?.path || firstUserImg?.url;
          }
        }

        // If still no image, do NOT override with dummy here;
        // let the UI fall back to whatever default PeopleComponent uses.
        if (!imagePath) {
          return undefined;
        }

        // Support object-style image values
        if (typeof imagePath === 'object') {
          const fromObj = imagePath?.path || imagePath?.url;
          imagePath = fromObj || '';
        }

        if (typeof imagePath !== 'string' || imagePath.trim() === '') {
          return undefined;
        }

        const trimmedImage = imagePath.trim();
        
        // If it's already a full URL, use it directly
        if (trimmedImage.startsWith('http://') || trimmedImage.startsWith('https://')) {
          return { uri: trimmedImage };
        }

        // Otherwise, construct the full URL from the base API URL
        const baseUrl = 'https://custom-dev.onlinetestingserver.com/danty-backend';
        const imageUrl = `${baseUrl}/storage/${trimmedImage}`;
        return { uri: imageUrl };
      };

      return list.map((item: any, index: number) => {
        // For my-likes API, user data is nested in item.target
        // For likes-me API, user data is nested in item.user
        // For viewed-me API, user data can be in item.viewer, item.viewed_user, item.viewer_user, or item.user
        let userData: any;
        if (isMyLikes) {
          userData = item?.target;
        } else if (isViewedMe) {
          userData = item?.viewer || item?.viewed_user || item?.viewer_user || item?.user || item;
        } else {
          userData = item?.user || item;
        }
        const createdAt = item?.created_at || userData?.created_at;

        // User ID for navigation to ViewProfile
        const userId = userData?.id ?? item?.viewer_id ?? item?.user_id;

        return {
          id: String(item?.id ?? userData?.id ?? index),
          userId,
          source: getImageSource(item, userData),
          text: userData?.full_name || userData?.name || userData?.username || 'Unknown',
          day: formatTimeAgo(createdAt),
        };
      });
    };

    switch (activeTab) {
      case 'myLikes':
        return transform(myLikesRes, true, false);
      case 'viewedMe':
        return transform(viewedMeRes, false, true);
      default:
        return transform(likesMeRes, false, false);
    }
  }, [activeTab, likesMeRes, myLikesRes, viewedMeRes]);

  const isCurrentTabLoading =
    (activeTab === 'likesMe' && likesMeLoading) ||
    (activeTab === 'myLikes' && myLikesLoading) ||
    (activeTab === 'viewedMe' && viewedMeLoading);

  const startTabSwitchLoader = (nextTab: TabKey) => {
    if (nextTab === activeTab) {
      return;
    }
    setActiveTab(nextTab);
    setIsTabSwitchLoading(true);
    if (tabSwitchTimeoutRef.current) {
      clearTimeout(tabSwitchTimeoutRef.current);
    }
    tabSwitchTimeoutRef.current = setTimeout(() => {
      setIsTabSwitchLoading(false);
    }, 2000);
  };

  useEffect(() => {
    return () => {
      if (tabSwitchTimeoutRef.current) {
        clearTimeout(tabSwitchTimeoutRef.current);
      }
    };
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      if (activeTab === 'likesMe') {
        await refetchLikesMe();
      } else if (activeTab === 'myLikes') {
        await refetchMyLikes();
      } else {
        await refetchViewedMe();
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleProfilePress = (userId: number | undefined) => {
    if (userId == null || userId === undefined) return;
    navigate('ViewProfileStack', {
      screen: 'ViewProfile',
      params: { userId, onRefresh: handleRefresh },
    });
  };

  const renderItem = ({ item }: { item: { id: string; userId?: number; source: any; text: string; day: string } }) => (
    <PeopleComponent
      source={item.source}
      text={item.text}
      day={item.day}
      onPress={() => handleProfilePress(item.userId)}
    />
  );

  return (
    <AppWrapper scroll refreshing={isRefreshing} onRefresh={handleRefresh}>
      <Row
        style={{
          gap: widthPixel(8),
          marginTop: 0,
          marginBottom: heightPixel(16),
          justifyContent: 'center',
        }}>
        <Button
          text="Likes Me"
          onPress={() => startTabSwitchLoader('likesMe')}
          rightIcon
          style={{ width: widthPixel(110), height: heightPixel(38) }}
          secondary={activeTab !== 'likesMe'}
        />
        <Button
          text="My Likes"
          onPress={() => startTabSwitchLoader('myLikes')}
          rightIcon
          style={{ width: widthPixel(110), height: heightPixel(38) }}
          secondary={activeTab !== 'myLikes'}
        />
        <Button
          text="Viewed Me"
          onPress={() => startTabSwitchLoader('viewedMe')}
          rightIcon
          style={{ width: widthPixel(110), height: heightPixel(38) }}
          secondary={activeTab !== 'viewedMe'}
        />
      </Row>

      {isTabSwitchLoading || isCurrentTabLoading ? (
        <View
          style={{
            marginTop: heightPixel(40),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <ActivityIndicator size="large" color={colors.orange} />
        </View>
      ) : (
        <FlatList
          data={getDataForTab}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ gap: heightPixel(12) }}
          scrollEnabled={false}
          ListEmptyComponent={
            <View
              style={{
                marginTop: heightPixel(40),
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: widthPixel(16),
              }}>
              <Text
                size={14}
                family="PlusJakartaSans"
                style={{ color: colors.gray, textAlign: 'center' }}>
                {activeTab === 'likesMe'
                  ? 'No one liked your profile yet.'
                  : activeTab === 'myLikes'
                  ? "You haven't liked any profile yet."
                  : 'No one viewed your profile yet.'}
              </Text>
            </View>
          }
        />
      )}
    </AppWrapper>
  );
};

export default SubscriptionFeature;
