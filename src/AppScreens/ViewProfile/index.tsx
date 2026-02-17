import { FlatList, Image, TouchableOpacity, View, ActivityIndicator, Modal } from 'react-native';
import SafeImage from '../../Components/SafeImage';
import { images } from '../../Assets/Images';
import Header from '../../Components/Header';
import ImageGallery from '../../Components/ImageGallery';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import VideoGallery from '../../Components/VideoGallery';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { styles } from './styles';
import ColorButton from '../../Components/ColorButtons';
import { useGetUserProfileByIdQuery, useLikeUserQuery, usePassUserQuery, useGetSubscriptionLogsQuery, useFavoriteUserMutation } from '../../Redux/Apis/User';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { colors } from '../../Utils/color';
import Toast from 'react-native-toast-message';
import { navigate, goBack } from '../../Utils/navigation';
import { DialogBox } from '../../Components/Popups/DialogBox';
import TrackPlayer, { useProgress, usePlaybackState, Capability, State, Event } from 'react-native-track-player';
import WaveformVisualizer from '../../Components/WaveformVisualizer';
import { useTranslation } from 'react-i18next';

interface ProfileQuestion {
  id: string;
  title: string;
  answer: string;
}

const ViewProfile = ({ route }: { route: any }) => {
  const { t } = useTranslation(['profile', 'onboarding']);
  const { userId, onRefresh } = route?.params || {};
  
  // State for like/pass actions
  const [likeUserId, setLikeUserId] = useState<number | null>(null);
  const [passUserId, setPassUserId] = useState<number | null>(null);
  const [hasSubscription, setHasSubscription] = useState<boolean | null>(null);
  const [isSubscriptionModalVisible, setIsSubscriptionModalVisible] = useState(false);
  
  // Audio player state
  const [hasEnded, setHasEnded] = useState(false);
  const [isAudioLoaded, setIsAudioLoaded] = useState(false);
  const trackIdRef = useRef<string | null>(null);
  const { position, duration } = useProgress();
  const playbackState = usePlaybackState();
  
  // API hook to fetch user profile
  const { data: profileData, isLoading, error } = useGetUserProfileByIdQuery(
    { userId: userId || 80 }, // Default to user ID 80 if not provided
    { skip: !userId } // Skip query if no userId provided
  );

  const userProfile = profileData?.data;

  // API query to check subscription status
  const { data: subscriptionLogsData } = useGetSubscriptionLogsQuery();

  // API queries for like/pass actions
  const { isLoading: isLiking } = useLikeUserQuery({ userId: likeUserId! }, { skip: !likeUserId });
  const { isLoading: isPassing } = usePassUserQuery({ userId: passUserId! }, { skip: !passUserId });
  const [favoriteUser, { isLoading: isFavoriting }] = useFavoriteUserMutation();

  useEffect(() => {
    // Check subscription status when subscription logs data is available
    if (subscriptionLogsData) {
      // Check for current_subscription flag in the response
      const currentSubscription = subscriptionLogsData?.current_subscription;
      // If current_subscription is null or undefined, user doesn't have subscription
      setHasSubscription(currentSubscription !== null && currentSubscription !== undefined);
    }
  }, [subscriptionLogsData]);

  // Initialize TrackPlayer
  useEffect(() => {
    const setupPlayer = async () => {
      try {
        // If already initialized, this will succeed
        await TrackPlayer.getCurrentTrack();
      } catch {
        // Not initialized ? perform setup
        try {
          await TrackPlayer.setupPlayer();
        } catch (e: any) {
          // Suppress double-initialization error
          const msg = String(e?.message || e);
          if (!msg.includes('already been initialized')) {
            throw e;
          }
        }
      }

      // Update capabilities
      await TrackPlayer.updateOptions({
        capabilities: [Capability.Play, Capability.Pause, Capability.Stop],
      });
    };
    setupPlayer();

    // Listen for playback end
    const playbackTrackChanged = TrackPlayer.addEventListener(
      Event.PlaybackTrackChanged,
      async (data) => {
        if (data.nextTrack == null) {
          // Playback ended
          setHasEnded(true);
        }
      }
    );

    const playbackStateListener = TrackPlayer.addEventListener(
      Event.PlaybackState,
      ({ state: tpState }) => {
        if (tpState === State.Ended) {
          setHasEnded(true);
        } else if (tpState === State.Playing) {
          setHasEnded(false);
        }
      }
    );

    return () => {
      playbackTrackChanged.remove();
      playbackStateListener.remove();
      TrackPlayer.reset().catch(() => {});
    };
  }, []);

  // Reset audio state when user changes
  useEffect(() => {
    return () => {
      // Reset when user changes
      trackIdRef.current = null;
      setIsAudioLoaded(false);
      setHasEnded(false);
    };
  }, [userProfile?.id]);

  // Helper to get audio URL (handles both string and object formats)
  const getAudioUrl = useCallback(() => {
    if (!userProfile?.audio) return null;
    // If audio is a string, return it directly
    if (typeof userProfile.audio === 'string') {
      return userProfile.audio;
    }
    // If audio is an object with path property
    return userProfile.audio?.path || null;
  }, [userProfile?.audio]);

  // Load audio track when user audio is available
  useEffect(() => {
    const loadAudioTrack = async () => {
      const audioUrl = getAudioUrl();
      if (!audioUrl || trackIdRef.current) return;

      try {
        const trackId = `profile-audio-${userProfile.id}`;
        
        await TrackPlayer.reset();
        await TrackPlayer.add({
          id: trackId,
          url: audioUrl,
          title: 'Profile Audio',
          artist: userProfile?.full_name || userProfile?.username || 'User',
        });

        trackIdRef.current = trackId;
        setIsAudioLoaded(true);
      } catch (error) {
        console.error('Failed to load audio track:', error);
      }
    };

    loadAudioTrack();
  }, [getAudioUrl, userProfile?.id]);

  // Handle play/pause using TrackPlayer
  const handlePlayPause = useCallback(async () => {
    const audioUrl = getAudioUrl();
    if (!audioUrl) return;

    try {
      if (!isAudioLoaded || !trackIdRef.current) {
        // Load track first
        const trackId = `profile-audio-${userProfile.id}`;
        
        await TrackPlayer.reset();
        await TrackPlayer.add({
          id: trackId,
          url: audioUrl,
          title: 'Profile Audio',
          artist: userProfile?.full_name || userProfile?.username || 'User',
        });

        trackIdRef.current = trackId;
        setIsAudioLoaded(true);
        setHasEnded(false);
        await TrackPlayer.play();
      } else {
        // Check if audio has ended - if so, restart from beginning
        if (hasEnded || (duration > 0 && position >= duration - 0.5)) {
          await TrackPlayer.seekTo(0);
          setHasEnded(false);
          await TrackPlayer.play();
        } else {
          // Toggle play/pause
          const state = await TrackPlayer.getState();
          if (state === State.Playing) {
            await TrackPlayer.pause();
          } else {
            await TrackPlayer.play();
          }
        }
      }
    } catch (error) {
      console.error('Failed to play/pause audio:', error);
    }
  }, [getAudioUrl, userProfile?.id, isAudioLoaded, hasEnded, position, duration]);

  // Check if audio is currently playing
  const isPlaying = playbackState.state === State.Playing;

  // Calculate progress percentage (0-1)
  const progress = useMemo(() => {
    if (!duration || duration === 0) return 0;
    return Math.min(position / duration, 1);
  }, [position, duration]);

  // Format time helper function
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Calculate age from date_of_birth
  const calculateAge = (dateOfBirth: string) => {
    if (!dateOfBirth) return 0;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Handle like action
  const handleLike = () => {
    // Check subscription first
    if (hasSubscription === false) {
      setIsSubscriptionModalVisible(true);
      return;
    }

    if (userProfile?.id) {
      setLikeUserId(userProfile.id);
      
      // Show success toaster
      Toast.show({
        type: 'success',
        text1: 'Liked! 💚',
        text2: `You liked ${userProfile?.full_name || userProfile?.username || 'this profile'}`,
        position: 'top',
        visibilityTime: 2000,
      });
      
      // Navigate back to home after a short delay
      setTimeout(() => {
        if (onRefresh) {
          onRefresh(); // Refresh profiles before going back
        }
        goBack();
        setLikeUserId(null);
      }, 1500);
    }
  };

  // Handle pass action
  const handlePass = () => {
    // Check subscription first
    if (hasSubscription === false) {
      setIsSubscriptionModalVisible(true);
      return;
    }

    if (userProfile?.id) {
      setPassUserId(userProfile.id);
      
      // Show info toaster
      Toast.show({
        type: 'info',
        text1: 'Passed 👋',
        text2: `You passed on ${userProfile?.full_name || userProfile?.username || 'this profile'}`,
        position: 'top',
        visibilityTime: 2000,
      });
      
      // Navigate back to home after a short delay
      setTimeout(() => {
        if (onRefresh) {
          onRefresh(); // Refresh profiles before going back
        }
        goBack();
        setPassUserId(null);
      }, 1500);
    }
  };

  // Handle star action
  const handleStar = async () => {
    // Check subscription first
    if (hasSubscription === false) {
      setIsSubscriptionModalVisible(true);
      return;
    }

    // Make API call if profile ID exists
    if (userProfile?.id && !isFavoriting) {
      try {
        await favoriteUser({ userId: userProfile.id }).unwrap();
        
        // Show success message
        Toast.show({
          type: 'success',
          text1: 'Added to Favorites ⭐',
          text2: `${userProfile?.full_name || userProfile?.username || 'This user'} has been added to your favorites`,
          position: 'top',
          visibilityTime: 2000,
        });
        
        // Navigate back to home after a short delay
        setTimeout(() => {
          if (onRefresh) {
            onRefresh(); // Refresh profiles before going back
          }
          goBack();
        }, 1500);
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
    }
  };

  // Dynamic data from API
  const userName = userProfile?.full_name || userProfile?.username || 'Unknown User';
  const userAge = userProfile?.date_of_birth ? calculateAge(userProfile.date_of_birth) : 0;
  // Prefer primary location from locations array; show address, city & country
  const locations = userProfile?.locations;
  const primaryLocation = locations?.find((loc: any) => loc?.type === 'primary') || locations?.[0];
  const userLocation = primaryLocation
    ? ([primaryLocation.address, primaryLocation.city, primaryLocation.country].filter(Boolean).join(', ') || userProfile?.country_code || 'Unknown')
    : userProfile?.country_code ? `${userProfile.country_code}` : 'Unknown';
  const userAbout = userProfile?.about || 'No description available';
  const userAboutMatch = userProfile?.about_match || 'No match description available';
  // Show verified badge only if email_verified_at is a non-null string
  const isVerified = userProfile?.email_verified_at && typeof userProfile.email_verified_at === 'string' && userProfile.email_verified_at.trim() !== '';
  
  // Images from profile API response structure only:
  // - data.image: top-level profile image (full URL string)
  // - data.images: array of { id, path, type, ... } — use path only

  // userImages: only from data.images[], each item's path as { uri }
  const rawImages = userProfile?.images || [];
  const userImages: { uri: string }[] = Array.isArray(rawImages)
    ? rawImages
        .map((img: any) => {
          const imagePath = img?.path;
          if (imagePath && typeof imagePath === 'string' && imagePath.trim() !== '') {
            return { uri: imagePath.trim() };
          }
          return null;
        })
        .filter((img): img is { uri: string } => img !== null)
    : [];

  // Profile header: data.image first (top-level), else first from data.images[].path
  let profileImageSource: { uri: string } | null = null;
  if (userProfile?.image && typeof userProfile.image === 'string' && userProfile.image.trim() !== '') {
    profileImageSource = { uri: userProfile.image.trim() };
  } else if (userImages.length > 0) {
    profileImageSource = userImages[0];
  }

  // Videos from data.videos[] only — each item's path as { uri }
  const rawVideos = userProfile?.videos || [];
  const userVideos = Array.isArray(rawVideos)
    ? rawVideos
        .map((v: any) => {
          const p = v?.path;
          if (p && typeof p === 'string' && p.trim() !== '') {
            return { uri: p.trim() };
          }
          return null;
        })
        .filter((v: any): v is { uri: string } => v !== null)
    : [];

  const userAudio = userProfile?.audio;
  const notSpecified = t('profile:viewProfile.notSpecified');

  // Dynamic profile questions based on API data
  const profileQuestions = [
    {
      id: '1',
      title: t('profile:viewProfile.questions.doYouDrink'),
      answer: userProfile?.profile?.do_you_drink || notSpecified,
    },
    {
      id: '2',
      title: t('profile:viewProfile.questions.doYouSmokeCigarettes'),
      answer: userProfile?.profile?.do_you_smoke_cigarettes || notSpecified,
    },
    {
      id: '3',
      title: t('profile:viewProfile.questions.doYouSmokeWeed'),
      answer: userProfile?.profile?.do_you_smoke_week || notSpecified,
    },
    {
      id: '4',
      title: t('profile:viewProfile.questions.doYouExercise'),
      answer: userProfile?.profile?.do_you_excercise || notSpecified,
    },
    {
      id: '5',
      title: t('profile:viewProfile.questions.doYouHavePets'),
      answer: userProfile?.profile?.do_you_have_any_pets || notSpecified,
    },
    {
      id: '6',
      title: t('profile:viewProfile.questions.whatMakesYouYou'),
      answer: userAbout,
    },
    {
      id: '7',
      title: t('profile:viewProfile.questions.communicationStyle'),
      answer: userProfile?.profile?.communication_style || notSpecified,
    },
    {
      id: '8',
      title: t('profile:viewProfile.questions.educationLevel'),
      answer: userProfile?.profile?.education_level || notSpecified,
    },
    {
      id: '9',
      title: t('profile:viewProfile.questions.loveLanguage'),
      answer: Array.isArray(userProfile?.profile?.love_language)
        ? userProfile.profile.love_language.join(', ')
        : userProfile?.profile?.love_language || notSpecified,
    },
    {
      id: '10',
      title: t('profile:viewProfile.questions.zodiacSign'),
      answer: userProfile?.profile?.zodiac_sign || notSpecified,
    },
    {
      id: '11',
      title: t('profile:viewProfile.questions.hasChildren'),
      answer: userProfile?.profile?.has_children || notSpecified,
    },
    {
      id: '12',
      title: t('profile:viewProfile.questions.religion'),
      answer: userProfile?.profile?.religion || notSpecified,
    },
    {
      id: '13',
      title: t('profile:viewProfile.questions.occupation'),
      answer: userProfile?.profile?.occupation || notSpecified,
    },
    {
      id: '14',
      title: t('profile:viewProfile.questions.whoToPlanDateWith'),
      answer: userAboutMatch,
    },
    {
      id: '15',
      title: t('profile:viewProfile.questions.politicalViews'),
      answer: userProfile?.profile?.political_views || notSpecified,
    },
    {
      id: '16',
      title: t('profile:viewProfile.questions.ethnicity'),
      answer: userProfile?.profile?.ethnicity || notSpecified,
    },
    {
      id: '17',
      title: t('profile:viewProfile.questions.languagesSpoken'),
      answer: userProfile?.profile?.languages_spoken?.join(', ') || notSpecified,
    },
    {
      id: '18',
      title: t('profile:viewProfile.questions.relationshipStatus'),
      answer: userProfile?.profile?.relationship_status || notSpecified,
    },
    {
      id: '19',
      title: t('profile:viewProfile.questions.bodyType'),
      answer: userProfile?.profile?.body_type || notSpecified,
    },
    {
      id: '20',
      title: t('profile:viewProfile.questions.relationshipType'),
      answer: userProfile?.profile?.type_of_relationship || notSpecified,
    },
    {
      id: '21',
      title: t('onboarding:options.heightQuestion'),
      answer: userProfile?.profile?.height
        ? t('profile:viewProfile.heightWithUnit', { height: userProfile.profile.height })
        : notSpecified,
    },
  ];
  const renderQuestionItem = ({ item }: { item: ProfileQuestion }) => (
    <View
      style={{
        marginBottom: vh,
        width: '100%',
        alignSelf: 'flex-start',
      }}>
      <Text
        family="PlusJakartaSans"
        weight="semibold"
        style={[styles.sectionHeader, { textAlign: 'left' }]}>
        {item.title}
      </Text>
      {item.answer ? (
        <Text family="PlusJakartaSans" style={styles.question}>
          {item.answer}
        </Text>
      ) : null}
    </View>
  );
  // Show loading state
  if (isLoading) {
    return (
      <AppWrapper scroll>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
          <ActivityIndicator size="large" color={colors.orange} />
          <Text style={{ marginTop: 10 }}>{t('profile:viewProfile.loading')}</Text>
        </View>
      </AppWrapper>
    );
  }

  // Show error state
  if (error) {
    return (
      <AppWrapper scroll>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', height: 400 }}>
          <Text style={{ color: 'red', textAlign: 'center' }}>
            {t('profile:viewProfile.error')}
          </Text>
        </View>
      </AppWrapper>
    );
  }

  return (
    <AppWrapper scroll>
      <View style={styles.container}>
        {profileImageSource ? (
          <SafeImage 
            source={profileImageSource} 
            style={styles.dummy} 
          />
        ) : (
          <View style={[styles.dummy, { 
            backgroundColor: '#f0f0f0', 
            justifyContent: 'center', 
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#ddd'
          }]}>
            <Text 
              family="PlusJakartaSans" 
              size={16} 
              weight="medium"
              style={{ 
                color: '#666', 
                textAlign: 'center',
                paddingHorizontal: 20
              }}
            >
              {t('profile:viewProfile.noImage')}
            </Text>
          </View>
        )}
        <Row align="center" justify="flex-start" style={{ width: '100%' }}>
          <Text size={24} family="PlusJakartaSans" style={styles.name}>
            {userName}, {userAge}
          </Text>
          {isVerified && (
            <Image source={images.icons.verified} style={styles.verified} />
          )}
        </Row>
        <Row
          align="center"
          justify="flex-start"
          style={{ width: '100%', marginBottom: vh * 2 }}>
          <Image source={images.icons.pin} style={styles.pin} />
          <Text family="PlusJakartaSans" size={14}>
            {userLocation}
          </Text>
        </Row>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          {t('profile:viewProfile.about')}
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          {userAbout}
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          {t('profile:viewProfile.hobbiesHeading')}
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          {userAboutMatch}
        </Text>
        <View style={{ alignSelf: 'flex-start' }}>
          <Header
            heading={t('onboarding:lifestyle.heading')}
            family="JosefinSans"
            weight="regular"
            headingSize={20}
          />
        </View>
        <FlatList
          data={profileQuestions}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={renderQuestionItem}
        />
      </View>
      {userImages.length > 0 && (
        <>
          <View style={styles.divder}></View>
          <ImageGallery title={t('profile:viewProfile.imagesTitle')} source={userImages} showDeleteIcon={false} />
          <View style={styles.divder}></View>
        </>
      )}
      {userVideos.length > 0 && (
        <>
          <View style={styles.divder}></View>
          <VideoGallery
            title={t('profile:viewProfile.videosTitle')}
            source={userVideos}
            onPlayPress={index => console.log('Play video at index:', index)}
          />
        </>
      )}
      {getAudioUrl() && (
        <>
          <Text family="PlusJakartaSans" size={14} style={styles.title1}>
            {t('profile:viewProfile.audioTitle')}
          </Text>
          <Row>
            <View style={styles.buttoncontainer2}>
              <View style={styles.audioWrapper}>
                <TouchableOpacity onPress={handlePlayPause}>
                  <View style={styles.circle}>
                    <Image 
                      source={isPlaying ? images.icons.pause : images.icons.play} 
                      style={styles.play} 
                    />
                  </View>
                </TouchableOpacity>
                <WaveformVisualizer
                  progress={progress}
                  isPlaying={isPlaying}
                  style={styles.sound}
                />
              </View>
              <View style={styles.timestampRow}>
                <Text size={12} family="JosefinSans" weight="semibold">
                  {formatTime(position || 0)}
                </Text>
                <Text size={12} family="JosefinSans" weight="semibold">
                  {formatTime(duration || 0)}
                </Text>
              </View>
            </View>
          </Row>
        </>
      )}

      <Row
        style={{
          marginRight: vh * 3,
          //   backgroundColor: 'green',
        }}>
        <ColorButton
          icon={{ width: widthPixel(20), height: heightPixel(28) }}
          source={images.icons.red}
          container={{
            backgroundColor: 'white',
            borderWidth: 1,
            borderColor: 'red',
            marginLeft: vh * 5,
            marginBottom: vh * 4,
          }}
          onPress={handlePass}
        />
        <ColorButton
          source={images.icons.star}
          container={{
            backgroundColor: '#413EC1',
            marginLeft: vh * 5,
            marginBottom: vh * 4,
            opacity: isFavoriting ? 0.6 : 1,
          }}
          icon={{
            width: widthPixel(25),
            height: heightPixel(28),
            alignSelf: 'center',
          }}
          onPress={handleStar}
        />
        <ColorButton
          source={images.icons.correct}
          container={{
            backgroundColor: '#3FD027',
            marginLeft: vh * 5,
            marginBottom: vh * 4,
          }}
          icon={{ width: widthPixel(25), height: heightPixel(28) }}
          onPress={handleLike}
        />
      </Row>
      
      {/* Midscreen loader for like/pass/favorite actions */}
      <Modal
        visible={isLiking || isPassing || isFavoriting}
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
                color: colors.darkBlack
              }}>
              {isFavoriting
                ? t('profile:viewProfile.loader.addingToFavorites')
                : isLiking
                ? t('profile:viewProfile.loader.likingProfile')
                : t('profile:viewProfile.loader.passingProfile')}
            </Text>
          </View>
        </View>
      </Modal>
      
      <DialogBox
        visible={isSubscriptionModalVisible}
        onClose={() => setIsSubscriptionModalVisible(false)}
        heading={t('profile:viewProfile.subscription.heading')}
        subheading={t('profile:viewProfile.subscription.subheading')}
        status="warning"
        button={[
          {
            text: t('profile:viewProfile.subscription.purchase'),
            onPress: () => {
              setIsSubscriptionModalVisible(false);
              navigate('AppNavigation', { screen: 'SubscrptionPlan' });
            },
          },
          {
            text: t('profile:viewProfile.subscription.cancel'),
            onPress: () => {
              setIsSubscriptionModalVisible(false);
            },
          },
        ]}
      />
    </AppWrapper>
  );
};
export default ViewProfile;
