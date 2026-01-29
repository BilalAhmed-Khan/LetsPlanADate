import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Modal, TouchableOpacity, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { images } from '../../../Assets/Images';
import PeopleComponent from '../../PeopleComponent';
import { heightPixel, widthPixel } from '../../../Utils/helpers';
import { colors } from '../../../Utils/color';
import Text from '../../Text';
import { styles } from './styles';
import { useGetFavoritedMeQuery } from '../../../Redux/Apis/User';
import { navigate } from '../../../Utils/navigation';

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

interface FavouritedMeModalProps {
  visible: boolean;
  onClose: () => void;
}

const FavouritedMeModal: React.FC<FavouritedMeModalProps> = ({ visible, onClose }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { data, isLoading, refetch } = useGetFavoritedMeQuery(undefined, {
    skip: !visible, // Only fetch when modal is visible
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refetch();
    } finally {
      setIsRefreshing(false);
    }
  };

  const transformedData = useMemo(() => {
    const favoritedMeData = data?.data || [];
    
    if (!favoritedMeData || favoritedMeData.length === 0) {
      return [];
    }

    const getImageSource = (user: any) => {
      // Try primary image fields
      let imagePath: any = user?.image || user?.profile?.image;

      // Fallback to first image in images array if available
      if (!imagePath && Array.isArray(user?.images) && user.images[0]) {
        const first = user.images[0];
        imagePath = typeof first === 'string' ? first : (first?.path || first?.url);
      }

      // If still no image, show dummy
      if (!imagePath) {
        return images.icons.dummy;
      }

      // Support object-style image values
      if (typeof imagePath === 'object') {
        const fromObj = imagePath?.path || imagePath?.url;
        imagePath = fromObj || '';
      }

      if (typeof imagePath !== 'string' || imagePath.trim() === '') {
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

    const transformed = favoritedMeData.map((user: any, index: number) => {
      // Get user name: prefer full_name, fallback to username
      const userName = user?.full_name?.trim() || user?.username?.trim() || 'Unknown';
      
      return {
        id: String(user?.id ?? index),
        userId: user?.id,
        source: getImageSource(user),
        text: userName,
        day: '', // Not showing time since API response doesn't include created_at for favorited me
      };
    });
    
    return transformed;
  }, [data]);

  const handleProfilePress = (userId: number | undefined) => {
    if (userId == null || userId === undefined) return;
    navigate('ViewProfileStack', {
      screen: 'ViewProfile',
      params: { userId },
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
            Favourited Me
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
                      No user favorited you yet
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

export default FavouritedMeModal;
