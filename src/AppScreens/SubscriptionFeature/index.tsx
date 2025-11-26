import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { images } from '../../Assets/Images';
import Button from '../../Components/Button';
import PeopleComponent from '../../Components/PeopleComponent';
import Row from '../../Components/Row';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import Text from '../../Components/Text';
import {
  useGetLikesMeQuery,
  useGetMyLikesQuery,
  useGetViewedMeQuery,
} from '../../Redux/Apis/User';

type TabKey = 'likesMe' | 'myLikes' | 'viewedMe';

const SubscriptionFeature = () => {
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
    const transform = (raw: any) => {
      if (!raw) {
        return [];
      }

      const list = Array.isArray(raw?.data) ? raw.data : raw;

      return list.map((item: any, index: number) => ({
        id: String(item?.id ?? index),
        source:
          item?.image || item?.avatar
            ? { uri: String(item.image || item.avatar) }
            : images.icons.dummy,
        text: item?.name || item?.full_name || item?.username || 'Unknown',
        day: item?.time_ago || item?.created_at || '1 Day Ago',
      }));
    };

    switch (activeTab) {
      case 'myLikes':
        return transform(myLikesRes);
      case 'viewedMe':
        return transform(viewedMeRes);
      default:
        return transform(likesMeRes);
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

  const renderItem = ({ item }) => (
    <PeopleComponent source={item.source} text={item.text} day={item.day} />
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
                style={{ color: colors.grey, textAlign: 'center' }}>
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
