import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Modal, TouchableOpacity, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { images } from '../../../Assets/Images';
import PeopleComponent from '../../PeopleComponent';
import { heightPixel, widthPixel } from '../../../Utils/helpers';
import { colors } from '../../../Utils/color';
import Text from '../../Text';
import { styles } from './styles';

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

interface MyFavoritesModalProps {
  visible: boolean;
  onClose: () => void;
}

const MyFavoritesModal: React.FC<MyFavoritesModalProps> = ({ visible, onClose }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [favoritesData, setFavoritesData] = useState<any[]>([]);

  // TODO: Replace with actual API call when endpoint is available
  // const { data, isLoading, refetch } = useGetMyFavoritesQuery();

  useEffect(() => {
    if (visible) {
      // Fetch favorites when modal opens
      fetchFavorites();
    } else {
      // Reset data when modal closes
      setFavoritesData([]);
    }
  }, [visible]);

  const fetchFavorites = async () => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API call
      // await refetch();
      // For now, show sample data
      const now = new Date();
      const sampleData = [
        {
          id: 1,
          user: {
            id: 101,
            full_name: 'Sarah Johnson',
            image: null,
          },
          created_at: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        },
        {
          id: 2,
          user: {
            id: 102,
            full_name: 'Michael Chen',
            image: null,
          },
          created_at: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
        },
        {
          id: 3,
          user: {
            id: 103,
            full_name: 'Emily Rodriguez',
            image: null,
          },
          created_at: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        },
        {
          id: 4,
          user: {
            id: 104,
            full_name: 'David Thompson',
            image: null,
          },
          created_at: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
        },
        {
          id: 5,
          user: {
            id: 105,
            full_name: 'Jessica Martinez',
            image: null,
          },
          created_at: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 1 week ago
        },
        {
          id: 6,
          user: {
            id: 106,
            full_name: 'James Wilson',
            image: null,
          },
          created_at: new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 2 weeks ago
        },
      ];
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      console.log('MyFavoritesModal - Setting sample data:', sampleData);
      setFavoritesData(sampleData);
      console.log('MyFavoritesModal - Data set, isLoading will be false');
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await fetchFavorites();
    } finally {
      setIsRefreshing(false);
    }
  };

  const transformedData = useMemo(() => {
    console.log('MyFavoritesModal - favoritesData:', favoritesData);
    if (!favoritesData || favoritesData.length === 0) {
      console.log('MyFavoritesModal - No data, returning empty array');
      return [];
    }

    const getImageSource = (imagePath: string | null | undefined) => {
      if (!imagePath || typeof imagePath !== 'string' || imagePath.trim() === '') {
        return images.icons.dummy;
      }

      const trimmedImage = imagePath.trim();
      
      if (trimmedImage.startsWith('http://') || trimmedImage.startsWith('https://')) {
        return { uri: trimmedImage };
      }

      const baseUrl = 'https://custom-dev.onlinetestingserver.com/danty-backend';
      const imageUrl = `${baseUrl}/storage/${trimmedImage}`;
      return { uri: imageUrl };
    };

    const transformed = favoritesData.map((item: any, index: number) => {
      const userData = item?.user || item?.target || item;
      const createdAt = item?.created_at || userData?.created_at;

      return {
        id: String(item?.id ?? userData?.id ?? index),
        source: getImageSource(userData?.image || userData?.avatar),
        text: userData?.full_name || userData?.name || userData?.username || 'Unknown',
        day: formatTimeAgo(createdAt),
      };
    });
    
    console.log('MyFavoritesModal - transformed data:', transformed);
    return transformed;
  }, [favoritesData]);

  const renderItem = ({ item }: { item: { id: string; source: any; text: string; day: string } }) => (
    <PeopleComponent source={item.source} text={item.text} day={item.day} />
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <View style={styles.dialogContainer}>
          <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
            <Image
              source={images.icons.cross}
              style={{ width: widthPixel(12), height: heightPixel(12) }}
            />
          </TouchableOpacity>
          
          <Text
            size={22}
            weight="bold"
            family="JosefinSans"
            style={styles.title}>
            My Favorites
          </Text>

          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.orange} />
            </View>
          ) : (
            <View style={styles.contentContainer}>
              <FlatList
                data={transformedData}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={[
                  styles.listContent,
                  transformedData.length === 0 && { flexGrow: 1, justifyContent: 'center' }
                ]}
                scrollEnabled={true}
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={true}
                ListEmptyComponent={
                  <View style={styles.emptyContainer}>
                    <Text
                      size={14}
                      family="PlusJakartaSans"
                      style={styles.emptyText}>
                      You haven't favorited any profile yet.
                    </Text>
                  </View>
                }
              />
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default MyFavoritesModal;
