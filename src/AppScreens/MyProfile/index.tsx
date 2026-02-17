import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { Image, TouchableOpacity, View, FlatList, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { images } from '../../Assets/Images';
import { styles } from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import ImageGallery from '../../Components/ImageGallery';
import VideoGallery from '../../Components/VideoGallery';
import Button from '../../Components/Button';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';
import { useGetUserProfileQuery, useGetCoinsBalanceQuery, useGetSubscriptionLogsQuery } from '../../Redux/Apis/User';
import { colors } from '../../Utils/color';
import SafeImage from '../../Components/SafeImage';
import TrackPlayer, { useProgress, usePlaybackState, Capability, State, Event } from 'react-native-track-player';
import WaveformVisualizer from '../../Components/WaveformVisualizer';
import VideoPlayerModal from '../../Components/Popups/VideoPlayerModal';
import ImageViewerModal from '../../Components/Popups/ImageViewerModal';
import MyFavoritesModal from '../../Components/Popups/MyFavoritesModal';
import FavouritedMeModal from '../../Components/Popups/FavouritedMeModal';
import { useTranslation } from 'react-i18next';
import Dropdown from '../../Components/DropDown';
import { changeAppLanguage } from '../../i18n/changeAppLanguage';

const MyProfile = () => {
  const { t, i18n } = useTranslation(['onboarding', 'profile']);
  const { data, isLoading, refetch } = useGetUserProfileQuery(undefined, { refetchOnFocus: true });
  const { data: coinsRes, isLoading: coinsLoading, isError: coinsError, refetch: refetchCoins } = useGetCoinsBalanceQuery(undefined, { refetchOnFocus: true });
  const { data: subscriptionLogsData } = useGetSubscriptionLogsQuery();
  const user = data?.data; // API shape: { data: { ...user } }
  const profile = user?.profile ?? {};
  const preferences = user?.preferences ?? {};

  const APP_LANGUAGE_OPTIONS = useMemo(
    () => [
      { id: 'en', title: t('profile:appLanguage.en'), style: {} as const },
      { id: 'es', title: t('profile:appLanguage.es'), style: {} as const },
      { id: 'ar', title: t('profile:appLanguage.ar'), style: {} as const },
      { id: 'tr', title: t('profile:appLanguage.tr'), style: {} as const },
    ],
    [t],
  );

  const selectedAppLanguage =
    APP_LANGUAGE_OPTIONS.find(o => o.id === i18n.language) ?? APP_LANGUAGE_OPTIONS[0];

  // Check if user has premium subscription
  const hasPremiumSubscription = useMemo(() => {
    if (!subscriptionLogsData?.current_subscription) {
      return false;
    }
    const subscription = subscriptionLogsData.current_subscription;
    const subscriptionName = subscription?.subscription_name || '';
    return subscriptionName.toLowerCase().includes('premium');
  }, [subscriptionLogsData]);

  // Modal states
  const [isMyFavoritesModalVisible, setIsMyFavoritesModalVisible] = useState(false);
  const [isFavouritedMeModalVisible, setIsFavouritedMeModalVisible] = useState(false);

  // Refetch profile data when screen comes into focus (e.g., after login)
  useFocusEffect(
    React.useCallback(() => {
      // Immediately refetch to get the latest user data
      refetch();
      refetchCoins();
    }, [refetch, refetchCoins])
  );

  // Audio player state
  const [hasEnded, setHasEnded] = useState(false);
  const [isAudioLoaded, setIsAudioLoaded] = useState(false);
  const trackIdRef = useRef<string | null>(null);
  const { position, duration } = useProgress();
  const playbackState = usePlaybackState();

  // Video player state
  const [selectedVideoUri, setSelectedVideoUri] = useState<string | null>(null);
  const [isVideoModalVisible, setIsVideoModalVisible] = useState(false);
  
  // Image viewer state
  const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);

  const display = (value: any) => {
    if (Array.isArray(value)) return value.length ? value.join(', ') : 'N/A';
    return value === null || value === undefined ? 'N/A' : String(value);
  };

  // Format time helper function
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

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
  }, [user?.id]);

  // Load audio track when user audio is available
  useEffect(() => {
    const loadAudioTrack = async () => {
      if (!user?.audio?.path || trackIdRef.current) return;

      try {
        const audioUrl = user.audio.path;
        const trackId = `profile-audio-${user.id}`;
        
        await TrackPlayer.reset();
        await TrackPlayer.add({
          id: trackId,
          url: audioUrl,
          title: 'Profile Audio',
          artist: user.full_name || 'User',
        });

        trackIdRef.current = trackId;
        setIsAudioLoaded(true);
      } catch (error) {
        console.error('Failed to load audio track:', error);
      }
    };

    loadAudioTrack();
  }, [user?.audio?.path, user?.id]);

  // Handle play/pause using TrackPlayer
  const handlePlayPause = useCallback(async () => {
    if (!user?.audio?.path) return;

    try {
      if (!isAudioLoaded || !trackIdRef.current) {
        // Load track first
        const audioUrl = user.audio.path;
        const trackId = `profile-audio-${user.id}`;
        
        await TrackPlayer.reset();
        await TrackPlayer.add({
          id: trackId,
          url: audioUrl,
          title: 'Profile Audio',
          artist: user.full_name || 'User',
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
  }, [user?.audio?.path, user?.id, isAudioLoaded, hasEnded, position, duration]);

  // Check if audio is currently playing
  const isPlaying = playbackState.state === State.Playing;

  // Calculate progress percentage (0-1)
  const progress = useMemo(() => {
    if (!duration || duration === 0) return 0;
    return Math.min(position / duration, 1);
  }, [position, duration]);

  // Helper to safely normalize image sources
  const normalizeImageSource = (img: any) => {
    if (!img) return null;
    if (typeof img === 'string' && img.trim() !== '') {
      return { uri: img.trim() };
    }
    if (typeof img === 'object') {
      const path = img?.path || img?.url || img?.thumbnail;
      if (path && typeof path === 'string' && path.trim() !== '') {
        return { uri: path.trim() };
      }
    }
    return null;
  };

  const image = (user?.images && user.images.length > 0)
    ? user.images.map((img: any) => normalizeImageSource(img)).filter((img: any) => img !== null)
    : [];

  // Extract video thumbnails and paths
  const videoThumbnails = (user?.videos && user.videos.length > 0)
    ? user.videos.map((v: any) => normalizeImageSource(v)).filter((img: any) => img !== null)
    : [];

  // Handle video play
  const handleVideoPlay = useCallback((index: number) => {
    if (user?.videos && user.videos[index]?.path) {
      const videoPath = user.videos[index].path;
      setSelectedVideoUri(videoPath);
      setIsVideoModalVisible(true);
    }
  }, [user?.videos]);

  const handleCloseVideoModal = useCallback(() => {
    setIsVideoModalVisible(false);
    setSelectedVideoUri(null);
  }, []);

  // Handle image press to open in full view
  const handleImagePress = useCallback((index: number) => {
    // The image array is already normalized and contains all images
    if (image && image.length > 0 && index < image.length) {
      const imageSource = image[index];
      // Extract URI from normalized image source
      let imageUri: string | null = null;
      
      if (typeof imageSource === 'string') {
        imageUri = imageSource;
      } else if (imageSource && typeof imageSource === 'object') {
        imageUri = (imageSource as any)?.uri || (imageSource as any)?.path || (imageSource as any)?.url || null;
      }
      
      if (imageUri) {
        setSelectedImageUri(imageUri);
        setIsImageModalVisible(true);
      }
    }
  }, [image]);

  // Handle close image modal
  const handleCloseImageModal = useCallback(() => {
    setIsImageModalVisible(false);
    setSelectedImageUri(null);
  }, []);

  // Handle profile image press to open in full view
  const handleProfileImagePress = useCallback(() => {
    // Determine dynamic profile image
    let profileImageSource: any = null;
    try {
      if (user?.image) {
        if (typeof user.image === 'string' && user.image.trim() !== '') {
          profileImageSource = { uri: user.image.trim() };
        } else if (typeof user.image === 'object') {
          const path = user.image?.path || user.image?.url;
          if (path && typeof path === 'string' && path.trim() !== '') {
            profileImageSource = { uri: path.trim() };
          }
        }
      } else if (Array.isArray(user?.images) && user.images.length > 0) {
        const first = user.images[0];
        const normalized = normalizeImageSource(first);
        if (normalized) {
          profileImageSource = normalized;
        }
      }
    } catch (e) {
      // keep null on any error
    }
    
    if (profileImageSource) {
      let imageUri: string | null = null;
      
      if (profileImageSource && typeof profileImageSource === 'object') {
        imageUri = (profileImageSource as any)?.uri || (profileImageSource as any)?.path || (profileImageSource as any)?.url || null;
      } else if (typeof profileImageSource === 'string') {
        imageUri = profileImageSource;
      }
      
      if (imageUri) {
        setSelectedImageUri(imageUri);
        setIsImageModalVisible(true);
      }
    }
  }, [user?.image, user?.images]);

  const profileQuestions = [
    { id: '1', title: 'Do you drink?', answer: profile?.do_you_drink ?? 'N/A' },
    { id: '2', title: 'Do you smoke cigarettes?', answer: profile?.do_you_smoke_cigarettes ?? 'N/A' },
    { id: '3', title: 'Do you smoke weed?', answer: profile?.do_you_smoke_week ?? 'N/A' },
    { id: '4', title: 'Do you exercise?', answer: profile?.do_you_excercise ?? 'N/A' },
    { id: '5', title: 'Do you have any pets?', answer: profile?.do_you_have_any_pets ?? 'N/A' },
    { id: '6', title: 'What makes you, you?', answer: user?.about || '' },
    { id: '7', title: "What's your communication style?", answer: profile?.communication_style || '' },
    { id: '8', title: "What's your highest education level?", answer: profile?.education_level || '' },
    {
      id: '22',
      title: "What's your love language?",
      answer: Array.isArray(profile?.love_language)
        ? profile.love_language.join(', ')
        : (profile?.love_language || ''),
    },
    { id: '9', title: 'What languages do you speak?', answer: Array.isArray(profile?.languages_spoken) ? profile.languages_spoken.join(', ') : (profile?.languages_spoken || '') },
    { id: '10', title: 'Who do you want to plan a date with?', answer: profile?.type_of_relationship || '' },
    { id: '11', title: "What's your zodiac sign?", answer: profile?.zodiac_sign || '' },
    { id: '12', title: 'Do you have children?', answer: profile?.has_children || '' },
    { id: '13', title: "What's your religion?", answer: profile?.religion || '' },
    { id: '14', title: 'What are your political views?', answer: profile?.political_views || '' },
    { id: '15', title: "What's your occupation?", answer: profile?.occupation || '' },
    { id: '16', title: 'Who I am looking to plan a date with?', answer: preferences?.gender || '' },
    { id: '17', title: "What's your ethnicity?", answer: profile?.ethnicity || '' },
    { id: '18', title: 'What languages do you prefer?', answer: user?.language || '' },
    { id: '19', title: "What's your relationship status?", answer: profile?.relationship_status || '' },
    { id: '20', title: "What's your body type?", answer: profile?.body_type || '' },
    { id: '21', title: t('onboarding:options.heightQuestion'), answer: profile?.height || '' },

  ];

  const renderQuestionItem = ({ item }: { item: any }) => (
    <View >
      <Row style={{ alignItems: 'center' }}>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          {item.title}
        </Text>
        {item.image && (
          <TouchableOpacity>
            <SafeImage source={item.image} style={styles.flagIcon} />
          </TouchableOpacity>
        )}
      </Row>
      <Text family="PlusJakartaSans" style={styles.question}>
        {display(item.answer)}
      </Text>
    </View>
  );

  // Show loader while fetching profile data
  if (isLoading) {
    return (
      <AppWrapper>
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={colors.orange} />
          <Text 
            size={16} 
            family="PlusJakartaSans" 
            weight="medium"
            style={styles.loaderText}
          >
            Loading profile...
          </Text>
        </View>
      </AppWrapper>
    );
  }

  return (
    <AppWrapper
      scroll
      contentContainerStyle={{ paddingTop: '2%', paddingHorizontal: 0 }}
      refreshing={isLoading || coinsLoading}
      onRefresh={() => {
        refetch();
        refetchCoins();
      }}>
      {/* App language selector (testing only, same as Login) */}
      <View style={{ width: '100%', paddingHorizontal: '5%', marginBottom: heightPixel(8) }}>
        <Text
          size={12}
          family="JosefinSans"
          style={{ marginBottom: 4 }}
          color={colors.darkBlue}>
          {t('profile:appLanguage.title')}
        </Text>
        <Dropdown
          label=""
          placeholder="Select language"
          items={APP_LANGUAGE_OPTIONS}
          selectedItem={selectedAppLanguage}
          onItemSelect={item => changeAppLanguage(String(item.id))}
          style={{ width: '100%' }}
        />
      </View>

      <TouchableOpacity 
        onPress={handleProfileImagePress}
        style={{ alignSelf: 'center' }}
        activeOpacity={0.8}>
        {(() => {
          // Determine dynamic profile image
          let profileImageSource: any = null;
          try {
            if (user?.image) {
              if (typeof user.image === 'string' && user.image.trim() !== '') {
                profileImageSource = { uri: user.image.trim() };
              } else if (typeof user.image === 'object') {
                const path = user.image?.path || user.image?.url;
                if (path && typeof path === 'string' && path.trim() !== '') {
                  profileImageSource = { uri: path.trim() };
                }
              }
            } else if (Array.isArray(user?.images) && user!.images.length > 0) {
              const first = user!.images[0];
              const normalized = normalizeImageSource(first);
              if (normalized) {
                profileImageSource = normalized;
              }
            }
          } catch (e) {
            // keep null on any error
          }
          
          if (profileImageSource) {
            return <SafeImage source={profileImageSource} style={styles.image} />;
          } else {
            return (
              <View style={[styles.image, styles.naContainer]}>
                <Image source={images.icons.person} style={styles.personIcon} />
              </View>
            );
          }
        })()}
      </TouchableOpacity>
      <Text
        size={14}
        family="JosefinSans"
        weight="semibold"
        style={styles.text}>
        {user?.full_name ? `${user.full_name}` : 'Profile'}
      </Text>

      <View style={styles.container}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: '5%' }}>
          <View>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>
              Username:
            </Text>
            <Text style={styles.value}>{display(user?.username)}</Text>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>Phone #:</Text>
            <Row align='center' style={{ marginVertical: 0 }}>
              <Image source={images.icons.usa} style={styles.flagIcon} />
              <Text style={styles.value}>{display(user?.phone)}</Text>
            </Row>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>Language:</Text>
            <Text style={styles.value}>{display(user?.language)}</Text>
            <TouchableOpacity style={styles.buyButton} onPress={() => navigate("CoinStoreStack")}>
              <Text style={styles.buyButtonText}>Buy Coins</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>
              Coins:
            </Text>
            <Row style={{ marginVertical: 0 }}>
              <Text style={styles.value} >{coinsLoading ? '...' : (coinsRes?.data?.balance ?? 'N/A')}</Text>
              <Image source={images.icons.coins} style={styles.coinIcon} />
            </Row>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>Email Address:</Text>
            <Text style={styles.value}>{display(user?.email)}</Text>
          </View>
        </View>
        <View style={styles.divder}></View>
        <View style={{ paddingHorizontal: '5%' }}>
          <Text family="PlusJakartaSans" style={styles.sectionHeader}>
            About
          </Text>
          <Text family="PlusJakartaSans" style={styles.question}>
            {display(user?.about)}
          </Text>

          {user?.locations && user.locations.length > 0 ? (
            <>
              <Text family="PlusJakartaSans" style={styles.sectionHeader}>
                Location
              </Text>
              <Text family="PlusJakartaSans" style={styles.question}>
                {(() => {
                  const primary = user.locations.find((l: any) => l?.type === 'primary') || user.locations[0];
                  const parts = [primary?.address, primary?.city, primary?.country].filter(Boolean);
                  return parts.length > 0 ? parts.join(', ') : (user?.country_code || 'N/A');
                })()}
              </Text>
            </>
          ) : null}

          {(profile?.outdoor_and_sports_hobbies?.length || profile?.artistic_and_creative_hobbies?.length || profile?.intellectual_and_educational_hobbies?.length || profile?.culinary_and_lifestyle_hobbies?.length || profile?.fitness_and_wellness_hobbies?.length || profile?.adventure_and_exploration_hobbies?.length || profile?.technology_and_gaming_hobbies?.length || profile?.social_and_community_hobbies?.length) ? (
            <>
              <Text family="PlusJakartaSans" style={styles.sectionHeader}>
                Explore your hobbies and interests
              </Text>
              <View style={styles.hobbiesContainer}>
                {[
                  ...(profile?.outdoor_and_sports_hobbies || []),
                  ...(profile?.artistic_and_creative_hobbies || []),
                  ...(profile?.intellectual_and_educational_hobbies || []),
                  ...(profile?.culinary_and_lifestyle_hobbies || []),
                  ...(profile?.fitness_and_wellness_hobbies || []),
                  ...(profile?.adventure_and_exploration_hobbies || []),
                  ...(profile?.technology_and_gaming_hobbies || []),
                  ...(profile?.social_and_community_hobbies || []),
                ].map((hobby, index) => (
                  <View key={index} style={styles.hobbyItem}>
                    <Text style={styles.bulletPoint}>*</Text>
                    <Text family="PlusJakartaSans" style={styles.hobbyText}>
                      {hobby}
                    </Text>
                  </View>
                ))}
              </View>
            </>
          ) : null}

          <>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              What are you looking for?
            </Text>
            <Text family="PlusJakartaSans" style={styles.question}>
              {display(user?.about_match)}
            </Text>
          </>

          <Header heading="Lets talk about lifestyle habits" headingSize={22} />

          <FlatList
            data={profileQuestions}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            renderItem={renderQuestionItem}
          />


        </View>
          <View style={styles.divder} />
        {image.length > 0 ? (
          <>
            <ImageGallery 
              title="Images" 
              source={image} 
              showDeleteIcon={false}
              onImagePress={handleImagePress}
            />
            <View style={styles.divder}></View>
          </>
        ) : (
          <>
            <View style={styles.sectionContainer}>
              <Text family="PlusJakartaSans" style={styles.sectionHeader}>
                Images
              </Text>
              <Text family="PlusJakartaSans" style={styles.naMessage}>
                No Images uploaded yet
              </Text>
            </View>
            <View style={styles.divder}></View>
          </>
        )}

        {videoThumbnails.length > 0 ? (
          <VideoGallery
            title="Videos"
            source={videoThumbnails}
            onPlayPress={handleVideoPlay}
          />
        ) : (
          <>
            <View style={styles.sectionContainer}>
              <Text family="PlusJakartaSans" style={styles.sectionHeader}>
                Videos
              </Text>
              <Text family="PlusJakartaSans" style={styles.naMessage}>
                No videos uploaded yet
              </Text>
            </View>
          </>
        )}
        <View style={styles.divder}></View>
        <View style={{ paddingHorizontal: '5%' }}>
          <Text size={14} family="PlusJakartaSans" style={styles.label2}>
            Audio
          </Text>
          {user?.audio?.path ? (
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
                    style={styles.waveformVisualizer}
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
          ) : (
            <Text family="PlusJakartaSans" style={styles.naMessage}>
              No audio uploaded yet
            </Text>
          )}

          <Row style={{ width: '100%' }} justify="space-between">
            <Button
              text="Edit Profile"
              style={{
                width: '48%',
                height: heightPixel(49),
              }}
              rightIcon={false}
              onPress={() => {
                navigate('EditProfile', { user });
              }}
            />
            <Button
              text="Change Password"
              style={{ width: '48%', height: heightPixel(49) }}
              rightIcon={false}
              onPress={() => {
                navigate('ChangePassword');
              }}
              secondary
            />
          </Row>

          <Button
            text="Likes Me"
            style={{
              width: '50%',
              height: heightPixel(49),
              marginTop: heightPixel(12),
            }}
            rightIcon={false}
            onPress={() => {
              navigate('SubscriptionFeature');
            }}
          />

          {hasPremiumSubscription && (
            <Row style={{gap: widthPixel(10)}}>
              <Button
                text="My Favorites"
                style={{
                  width: '50%',
                  height: heightPixel(49),
                  marginTop: heightPixel(12),
                }}
                rightIcon={false}
                onPress={() => {
                  setIsMyFavoritesModalVisible(true);
                }}
              />
              <Button
                text="Favorited Me"
                style={{
                  width: '50%',
                  height: heightPixel(49),
                  marginTop: heightPixel(12),
                }}
                rightIcon={false}
                onPress={() => {
                  setIsFavouritedMeModalVisible(true);
                }}
                secondary
              />
            </Row>
          )}
        </View>
      </View>

      <VideoPlayerModal
        visible={isVideoModalVisible}
        videoUri={selectedVideoUri}
        onClose={handleCloseVideoModal}
      />
      
      {/* Image Viewer Modal */}
      <ImageViewerModal
        visible={isImageModalVisible}
        imageUri={selectedImageUri}
        onClose={handleCloseImageModal}
      />

      {/* My Favorites Modal */}
      <MyFavoritesModal
        visible={isMyFavoritesModalVisible}
        onClose={() => setIsMyFavoritesModalVisible(false)}
      />

      {/* Favourited Me Modal */}
      <FavouritedMeModal
        visible={isFavouritedMeModalVisible}
        onClose={() => setIsFavouritedMeModalVisible(false)}
      />
    </AppWrapper>
  );
};

export default MyProfile;
