import {
  Image,
  ImageBackground,
  StyleSheet,
  Touchable,
  TouchableOpacity,
  View,
  FlatList,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import ColorButton from '../ColorButtons';
import { images } from '../../Assets/Images';
import Row from '../Row';
import Text from '../Text';
import { DialogBox } from '../Popups/DialogBox';
import { navigate } from '../../Utils/navigation';
import { useState, useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '@react-native-community/blur';
import { IProfile } from '../../Interfaces';
import { useLikeUserQuery, usePassUserQuery, useFavoriteUserMutation } from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';

interface HomeCardProps {
  source?: any;
  images?: any[];
  profile?: IProfile;
  onAction?: (action: 'like' | 'pass' | 'superlike') => void;
  onRefresh?: () => void;
  hasSubscription?: boolean | null;
}

const HomeCard = ({ source, images: cardImages, profile, onAction, onRefresh, hasSubscription }: HomeCardProps) => {
  console.log('profile', profile);
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [isSubscriptionModalVisible, setIsSubscriptionModalVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [likeUserId, setLikeUserId] = useState<number | null>(null);
  const [passUserId, setPassUserId] = useState<number | null>(null);
  const [showSubscriptionCloseLoader, setShowSubscriptionCloseLoader] = useState(false);

  
  // API queries - trigger when userId is set
  const { isLoading: isLiking } = useLikeUserQuery({ userId: likeUserId! }, { skip: !likeUserId });
  const { isLoading: isPassing } = usePassUserQuery({ userId: passUserId! }, { skip: !passUserId });
  const [favoriteUser, { isLoading: isFavoriting }] = useFavoriteUserMutation();
  
  // Handle subscription modal close loader - show for 2 seconds
  useEffect(() => {
    if (showSubscriptionCloseLoader) {
      const timer = setTimeout(() => {
        setShowSubscriptionCloseLoader(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showSubscriptionCloseLoader]);
  
  // Calculate age from date_of_birth
  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Use profile data if available, otherwise fallback to props
  const profileName = profile?.full_name || profile?.username || 'Alfonso Gouse';
  const profileAge = profile?.date_of_birth ? calculateAge(profile.date_of_birth) : 23;
  const profileLocation = profile?.country_code ? `${profile.country_code} (16.8 km away)` : 'California (16.8 km away)';

  /**
   * Show badge only if the profile coming from `user/search` API
   * has a non-empty `subscriptions` object/array in the response.
   * (Previously this was based on `email_verified_at`.)
   */
  const rawSubscriptions: any = (profile as any)?.subscription;
  const hasSubscriptions =
    !!rawSubscriptions &&
    (Array.isArray(rawSubscriptions)
      ? rawSubscriptions.length > 0
      : typeof rawSubscriptions === 'object'
        ? Object.keys(rawSubscriptions).length > 0
        : false);

        console.log('hasSubscriptions', hasSubscriptions);
  const isVerified = hasSubscriptions;
  
  // Process profile images - profile.image FIRST, then profile.images array
  const profileImagesList: Array<string | { uri: string } | number> = [];

  // STEP 1: Add main profile image FIRST if it exists (string URL)
  if (profile?.image && typeof profile.image === 'string' && profile.image.trim() !== '') {
    profileImagesList.push(profile.image); // Add as string, will be converted to { uri: string } in renderItem
  }

  // STEP 2: Process images array from API and add all items
  const profileImagesArray = (profile as any)?.images || [];
  if (Array.isArray(profileImagesArray) && profileImagesArray.length > 0) {
    profileImagesArray.forEach((imgObj: any) => {
      if (imgObj && typeof imgObj === 'object' && !Array.isArray(imgObj)) {
        // Extract path property (primary) or url property (fallback)
        let imagePath: any = null;
        
        // Try path first
        if (imgObj.path !== undefined && imgObj.path !== null) {
          imagePath = imgObj.path;
        }
        // Fallback to url
        else if (imgObj.url !== undefined && imgObj.url !== null) {
          imagePath = imgObj.url;
        }
        
        // CRITICAL: Ensure imagePath is a STRING, not an object
        if (imagePath !== null && imagePath !== undefined) {
          // Convert to string if it's not already
          const uriString = typeof imagePath === 'string' 
            ? imagePath.trim() 
            : (typeof imagePath === 'number' 
              ? String(imagePath) 
              : null);
          
          // Only add if we have a valid non-empty string
          if (uriString && uriString !== '' && uriString !== 'null' && uriString !== 'undefined') {
            profileImagesList.push({ uri: uriString });
          }
        }
      }
    });
  }

  // Default images if none provided (only for non-profile cards)
  const defaultImages = [images.icons.dummy, images.icons.dummy, images.icons.dummy];
  
  // Use processed images or fallback to defaults
  let rawImageList = profile 
    ? (profileImagesList.length > 0 ? profileImagesList : defaultImages)
    : (cardImages || defaultImages);
  
  // FINAL SAFETY: Normalize the entire imageList to ensure NO raw objects
  const imageList = rawImageList.map((item: any) => {
    // If it's a number (local image), return as-is
    if (typeof item === 'number') {
      return item;
    }
    
    // If it's a string, return as-is (will be converted in renderItem)
    if (typeof item === 'string' && item.trim() !== '') {
      return item;
    }
    
    // If it's an object with uri property
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      if (item.uri !== undefined && item.uri !== null) {
        const uriValue = item.uri;
        // Ensure uri is a string
        if (typeof uriValue === 'string' && uriValue.trim() !== '') {
          return { uri: uriValue.trim() };
        }
      }
    }
    
    // Fallback to default for any invalid item
    return images.icons.dummy;
  });
  
  const handleDialog = () => {
    setDialogVisible(true);
  };

  const handleLike = () => {
    // Check subscription first
    if (hasSubscription === false) {
      setIsSubscriptionModalVisible(true);
      return;
    }

    if (profile?.id) {
      setLikeUserId(profile.id);
      
      // Show success toaster
      Toast.show({
        type: 'success',
        text1: 'Liked! 💚',
        text2: `You liked ${profile?.full_name || profile?.username || 'this profile'}`,
        position: 'top',
        visibilityTime: 2000,
      });
      
      // Call the onAction callback to move to next profile
      setTimeout(() => {
        if (onAction) {
          onAction('like');
        }
        setLikeUserId(null);
      }, 500);
    }
  };

  const handlePass = () => {
    // Check subscription first
    if (hasSubscription === false) {
      setIsSubscriptionModalVisible(true);
      return;
    }

    if (profile?.id) {
      setPassUserId(profile.id);
      
      // Show info toaster
      Toast.show({
        type: 'info',
        text1: 'Passed 👋',
        text2: `You passed on ${profile?.full_name || profile?.username || 'this profile'}`,
        position: 'top',
        visibilityTime: 2000,
      });
      
      // Call the onAction callback to move to next profile
      setTimeout(() => {
        if (onAction) {
          onAction('pass');
        }
        setPassUserId(null);
      }, 500);
    }
  };

  const handleStar = async () => {
    // Check subscription first
    if (hasSubscription === false) {
      setIsSubscriptionModalVisible(true);
      return;
    }

    // Make API call if profile ID exists
    if (profile?.id && !isFavoriting) {
      try {
        await favoriteUser({ userId: profile.id }).unwrap();
        
        // Show success message
        Toast.show({
          type: 'success',
          text1: 'Added to Favorites ⭐',
          text2: `${profile?.full_name || profile?.username || 'This user'} has been added to your favorites`,
          position: 'top',
          visibilityTime: 2000,
        });
        
        // Call the onAction callback to move to next profile
        setTimeout(() => {
          if (onAction) {
            onAction('superlike');
          }
        }, 500);
      } catch (error) {
        // Show error message
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Failed to add to favorites. Please try again.',
          position: 'top',
          visibilityTime: 2000,
        });
      }
    } else if (onAction) {
      onAction('superlike');
    } else {
      handleDialog();
    }
  };

  

  const onScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.height;
    const index = event.nativeEvent.contentOffset.y / slideSize;
    const roundIndex = Math.round(index);
    setCurrentImageIndex(roundIndex);
  };
  return (
    <View
      style={{
        height: heightPixel(492),
        width: '100%',
        backgroundColor: colors.secondary,
        borderRadius: heightPixel(20),
        paddingHorizontal: widthPixel(8),
        paddingTop: heightPixel(10),
      }}>
      <View style={{ height: heightPixel(381), position: 'relative', borderRadius: heightPixel(20), overflow: 'hidden' }}>
        {imageList.length > 0 ? (
          <FlatList
            data={imageList}
            pagingEnabled
            showsVerticalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={16}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => {
              let imageSource: any = images.icons.dummy; // Default fallback
              
              try {
                if (typeof item === 'string' && item.trim() !== '') {
                  // String URL - convert to { uri: string }
                  imageSource = { uri: item.trim() };
                } else if (typeof item === 'number') {
                  // Local image reference (from require())
                  imageSource = item;
                } else if (item && typeof item === 'object' && !Array.isArray(item)) {
                  // Check if it's already formatted { uri: string }
                  if (item.uri !== undefined && item.uri !== null) {
                    // CRITICAL: Ensure uri is a STRING, not an object
                    const uriValue = item.uri;
                    if (typeof uriValue === 'string' && uriValue.trim() !== '') {
                      imageSource = { uri: uriValue.trim() };
                    } else {
                      // uri is not a string, use default
                      imageSource = images.icons.dummy;
                    }
                  } else {
                    // Object but no uri property, use default
                    imageSource = images.icons.dummy;
                  }
                } else {
                  // Invalid type, use default
                  imageSource = images.icons.dummy;
                }
              } catch (error) {
                // If anything fails, use default
                console.warn('Error processing image source:', error);
                imageSource = images.icons.dummy;
              }
              
              // FINAL VALIDATION: Ensure imageSource is safe
              if (imageSource !== null && imageSource !== undefined) {
                // If it's an object with uri, ensure uri is a string
                if (typeof imageSource === 'object' && imageSource.uri) {
                  if (typeof imageSource.uri !== 'string') {
                    imageSource = images.icons.dummy;
                  }
                }
              } else {
                imageSource = images.icons.dummy;
              }
              
              return (
                <ImageBackground
                  source={imageSource}
                  style={{
                    width: widthPixel(375), // Full width of the card
                    height: heightPixel(381), // Full height of the container
                    borderRadius: heightPixel(20),
                  }}
                  imageStyle={{
                    borderRadius: heightPixel(20),
                  }}>
                <LinearGradient
                  colors={['rgba(255,255,255,0.1)', 'rgba(0,0,0,0.75)']}
                  style={{
                    flex: 1,
                    borderRadius: heightPixel(20),
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      padding: heightPixel(15),
                      paddingVertical: heightPixel(25),
                      zIndex: 5,
                    }}>
                    <View
                      style={{
                        borderColor: 'white',
                        borderWidth: 1,
                        borderRadius: widthPixel(30),
                        padding: heightPixel(10),
                        position: "relative",
                        overflow: "hidden"
                      }}>
                      <BlurView style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }} blurType='light' />
                      <Text
                        family="PlusJakartaSans"
                        weight="regular"
                       
                        size={12}
                        style={{
                          color: colors.secondary,
                          marginVertical: heightPixel(2),
                        }}>
                        {profileLocation}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        console.log('Person icon pressed - navigating to ViewProfileStack');
                        navigate('ViewProfileStack', { 
                          screen: 'ViewProfile', 
                          params: { 
                            userId: profile?.id,
                            onRefresh: onRefresh
                          } 
                        });
                      }}
                      style={{
                        width: widthPixel(48),
                        height: heightPixel(48),
                        borderRadius: widthPixel(48 / 2),
                        borderColor: 'white',
                        borderWidth: 2,
                        position: 'relative',
                        overflow: 'hidden',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 10,
                        marginRight: widthPixel(50),
                        // shadowColor: '#000',
                        // shadowOffset: {
                        //   width: 0,
                        //   height: 2,
                        // },
                        // shadowOpacity: 0.25,
                        // shadowRadius: 3.84,
                        // elevation: 5,
                      }}>
                      <BlurView style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} blurType='light' />
                      <Image
                        source={images.icons.person}
                        style={{
                          height: heightPixel(24),
                          width: widthPixel(24),
                          resizeMode: 'contain',
                          tintColor: 'white',
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingVertical: heightPixel(20),
                      paddingRight: widthPixel(40),
                    }}>
                    <Text
                      family="PlusJakartaSans"
                      size={22}
                      weight="semibold"
                      style={{ color: colors.secondary }}>
                      {profileName}, {profileAge}
                    </Text>
                    {isVerified && (
                      <Image
                        source={images.icons.verified}
                        style={{
                          width: widthPixel(24),
                          height: heightPixel(22),
                          marginLeft: widthPixel(8),
                        }}
                      />
                    )}
                  </View>
                </LinearGradient>
              </ImageBackground>
              );
            }}
          />
        ) : (
          // No image available - show text overlay
          <View
            style={{
              width: widthPixel(375),
              height: heightPixel(381),
              borderRadius: heightPixel(20),
              backgroundColor: colors.secondary,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <LinearGradient
              colors={['rgba(255,255,255,0.1)', 'rgba(0,0,0,0.75)']}
              style={{
                flex: 1,
                borderRadius: heightPixel(20),
                justifyContent: 'space-between',
                width: '100%',
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  padding: heightPixel(15),
                  paddingVertical: heightPixel(25),
                }}>
                <View
                  style={{
                    borderColor: 'white',
                    borderWidth: 1,
                    borderRadius: widthPixel(30),
                    padding: heightPixel(10),
                    position: "relative",
                    overflow: "hidden"
                  }}>
                 <BlurView style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }} blurType='light' />
                  <Text
                    family="PlusJakartaSans"
                    weight="regular"
                    size={12}
                    style={{
                      color: colors.secondary,
                    }}>
                    {profileLocation}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    console.log('Person icon pressed - navigating to ViewProfileStack');
                    navigate('AppNavigation', {
                      screen: 'ViewProfileStack',
                      params: {
                        screen: 'ViewProfile',
                        params: {
                          userId: profile?.id,
                          onRefresh: onRefresh,
                        },
                      },
                    });
                  }}
                  style={{
                    width: widthPixel(48),
                    height: heightPixel(48),
                    borderRadius: widthPixel(48 / 2),
                    borderColor: 'white',
                    borderWidth: 2,
                    position: 'relative',
                    overflow: 'hidden',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 10,
                    marginRight: widthPixel(50),
                    // shadowColor: '#000',
                    // shadowOffset: {
                    //   width: 0,
                    //   height: 2,
                    // },
                    // shadowOpacity: 0.25,
                    // shadowRadius: 3.84,
                    // elevation: 5,
                  }}>
                  <BlurView style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} blurType='light' />
                  <Image
                    source={images.icons.person}
                    style={{
                      height: heightPixel(24),
                      width: widthPixel(24),
                      resizeMode: 'contain',
                      tintColor: 'white',
                    }}
                  />
                </TouchableOpacity>
              </View>
              
              {/* No image available text */}
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  family="PlusJakartaSans"
                  size={18}
                  weight="medium"
                  style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    textAlign: 'center',
                    paddingRight: widthPixel(50),
                  }}>
                  No image available
                </Text>
              </View>
              
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingVertical: heightPixel(20),
                  paddingRight: widthPixel(40),
                }}>
                <Text
                  family="PlusJakartaSans"
                  size={22}
                  weight="semibold"
                  style={{ color: colors.secondary }}>
                  {profileName}, {profileAge}
                </Text>
                {isVerified && (
                  <Image
                    source={images.icons.verified}
                    style={{
                      width: widthPixel(24),
                      height: heightPixel(22),
                      marginLeft: widthPixel(8),
                    }}
                  />
                )}
              </View>
            </LinearGradient>
          </View>
        )}
        
        {/* Scroll Indicator - only show when there are multiple images */}
        {imageList.length > 1 && (
          <View style={{
            position: 'absolute',
            right: widthPixel(15),
            top: '50%',
            transform: [{ translateY: -heightPixel(50) }],
            width: widthPixel(4),
            height: heightPixel(100),
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            borderRadius: widthPixel(2),
            justifyContent: 'center',
            alignItems: 'center',
          }} pointerEvents="none">
            <View style={{
              width: widthPixel(4),
              height: heightPixel(100 / imageList.length),
              backgroundColor: 'white',
              borderRadius: widthPixel(2),
              position: 'absolute',
              top: (heightPixel(100 / imageList.length) * currentImageIndex) + heightPixel(2),
              left: 0,
            }} />
          </View>
        )}
      </View>
      <View
        style={{
          flexDirection: 'row',
          // height: '1%',
          flex: 1,
          width: '100%',
          justifyContent: 'space-evenly',
          alignItems: 'center',
        }}>
        <ColorButton
          source={images.icons.red}
          container={{
            backgroundColor: 'white',
            borderWidth: 1,
            borderColor: 'red',
            opacity: isPassing ? 0.6 : 1,
          }}
          onPress={() => {
            if (profile?.id && !isPassing) {
              handlePass();
            } else if (onAction) {
              onAction('pass');
            } else {
              handleDialog();
            }
          }}
        />
        <ColorButton
          source={images.icons.star}
          container={{
            backgroundColor: colors.purple,
            opacity: isFavoriting ? 0.6 : 1,
          }}
          onPress={handleStar}
        />
        <ColorButton
          source={images.icons.correct}
          container={{
            backgroundColor: colors.green,
            opacity: isLiking ? 0.6 : 1,
          }}
          onPress={() => {
            if (profile?.id && !isLiking) {
              handleLike();
            } else if (onAction) {
              onAction('like');
            } else {
              handleDialog();
            }
          }}
        />
      </View>
      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Buy Subscription"
        subheading="To use this feature you need to upgrade your membership to one of our paid plans."
        status="warning"
        button={[
          {
            text: 'Upgrade',
            onPress: () => {
              setDialogVisible(false);
              navigate('DrawerNavigation', { screen: 'SubscriptionStack' });
            },
          },
          {
            text: 'Cancel',
            onPress: () => {
              setDialogVisible(false);
            },
          },
        ]}
      />
      <DialogBox
        visible={isSubscriptionModalVisible}
        onClose={() => {
          setIsSubscriptionModalVisible(false);
          setShowSubscriptionCloseLoader(true);
        }}
        heading="Buy Subscription"
        subheading="To like, pass, or star profiles, you need to purchase a subscription."
        status="warning"
        button={[
          {
            text: 'Purchase',
            onPress: () => {
              setIsSubscriptionModalVisible(false);
              setShowSubscriptionCloseLoader(true);
              navigate('DrawerNavigation', { screen: 'SubscriptionStack' });
            },
          },
          {
            text: 'Cancel',
            onPress: () => {
              setIsSubscriptionModalVisible(false);
              setShowSubscriptionCloseLoader(true);
            },
          },
        ]}
      />
      {/* Midscreen Loader for Favoriting */}
      <Modal
        visible={isFavoriting}
        transparent
        animationType="fade"
        statusBarTranslucent>
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={{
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
                color: colors.darkBlack || '#242E49'
              }}>
              Adding to Favorites...
            </Text>
          </View>
        </View>
      </Modal>
      {/* Midscreen Loader for Subscription Modal Close */}
      <Modal
        visible={showSubscriptionCloseLoader}
        transparent
        animationType="fade"
        statusBarTranslucent>
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={{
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
                color: colors.darkBlack || '#242E49'
              }}>
              Loading...
            </Text>
          </View>
        </View>
      </Modal>
      <Toast />
    </View>
  );
};
export default HomeCard;
