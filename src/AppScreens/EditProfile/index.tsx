import React, { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import {
  Image,
  TouchableOpacity,
  View,
  FlatList,
  StyleSheet,
  ViewStyle,
  Alert,
  Platform,
  ActionSheetIOS,
  Modal,
  ActivityIndicator,
} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { images } from '../../Assets/Images';
import { styles } from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import ImageGallery from '../../Components/ImageGallery';
import VideoGallery from '../../Components/VideoGallery';
import Button from '../../Components/Button';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import PhoneNumberTextInput from '../../Components/Phone';
import Dropdown from '../../Components/DropDown';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { goBack, navigate } from '../../Utils/navigation';
import { useRoute } from '@react-navigation/native';
import { useUpdateProfileMutation, useGetUserProfileQuery } from '../../Redux/Apis/User';
import SafeImage from '../../Components/SafeImage';
import TrackPlayer, { useProgress, usePlaybackState, Capability, State, Event } from 'react-native-track-player';
import WaveformVisualizer from '../../Components/WaveformVisualizer';
import ImagePicker from 'react-native-image-crop-picker';
import { FilterValueSelectionPopup } from '../../Components/Popups/FilterValueSelectionPopup';
import { TextInputModal } from '../../Components/Popups/TextInputModal';
import { LocationInputModal } from '../../Components/Popups/LocationInputModal';
import { LanguageSelectionModal } from '../../Components/Popups/LanguageSelectionModal';
import {
  drinkingOptions,
  cigarettesSmokingOptions,
  weedSmokingOptions,
  exerciseOptions,
  petsOptions,
  whatMakesThemOptions,
  communicationStyleOptions,
  educationOptions,
  zodiacSignOptions,
  childrenOptions,
  politicalViewsOptions,
  religionOptions,
  occupationOptions,
  hobbiesOptions,
} from '../../Utils/data';

// Language options for multi-select
const LANGUAGE_OPTIONS = [
  'English',
  'Chinese',
  'Czech',
  'Danish',
  'Dutch',
  'French',
  'German',
  'Greek',
  'Hebrew',
  'Italian',
  'Japanese',
  'Korean',
  'Norwegian',
  'Polish',
  'Portuguese',
  'Russian',
  'Sign language',
  'Spanish',
  'Swedish',
  'Other',
];

const EditProfile = () => {
  const route = useRoute<any>();
  const routeUser = route?.params?.user;
  
  // Get fresh profile data from API (this will update when refetched)
  const { data: profileData, isLoading: isProfileLoading, refetch: refetchProfile } = useGetUserProfileQuery();
  
  // Use fresh data from API if available, otherwise fallback to route params
  const apiUser = profileData?.data;
  const user = apiUser || routeUser;
  const profile = user?.profile ?? {};
  const preferences = user?.preferences ?? {};
  
  const display = (v: any) => (v === null || v === undefined || v === '' ? 'N/A' : Array.isArray(v) ? (v.length ? v.join(', ') : 'N/A') : String(v));
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [shouldNavigateOnClose, setShouldNavigateOnClose] = useState(false);
  const [isErrorDialogVisible, setErrorDialogVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isUpdatingField, setIsUpdatingField] = useState(false);
  const [updatingFieldName, setUpdatingFieldName] = useState<string>('');
  
  // Filter modal states
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [currentFilterField, setCurrentFilterField] = useState<string | null>(null);
  const [currentFilterOptions, setCurrentFilterOptions] = useState<string[]>([]);
  const [currentFilterHeading, setCurrentFilterHeading] = useState<string>('');
  const [currentFilterInitialValue, setCurrentFilterInitialValue] = useState<string | string[] | null>(null);
  
  // Text input modal states
  const [textInputModalVisible, setTextInputModalVisible] = useState(false);
  const [currentTextField, setCurrentTextField] = useState<string | null>(null);
  const [currentTextHeading, setCurrentTextHeading] = useState<string>('');
  const [currentTextInitialValue, setCurrentTextInitialValue] = useState<string>('');
  
  // Location modal states
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [locationInitialValues, setLocationInitialValues] = useState<any>({});
  
  // Language modal states
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  
  // Profile image state
  const [profileImage, setProfileImage] = useState<any>(null);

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

  // Audio player state - declare before useCallback
  const [hasEnded, setHasEnded] = useState(false);
  const [isAudioLoaded, setIsAudioLoaded] = useState(false);
  const trackIdRef = useRef<string | null>(null);
  const { position, duration } = useProgress();
  const playbackStateHook = usePlaybackState();
  const playbackState = useMemo(() => {
    return playbackStateHook || { state: State.None };
  }, [playbackStateHook]);

  // Check if audio is currently playing
  const isPlaying = playbackState?.state === State.Playing;

  // Calculate progress percentage (0-1)
  const progress = useMemo(() => {
    if (!duration || duration === 0) return 0;
    return Math.min(position / duration, 1);
  }, [position, duration]);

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

  const initialFullName = (user?.full_name && String(user.full_name).trim() !== '')
    ? String(user.full_name)
    : (user?.username || '');
  const [fullName, setFullName] = useState<string>(initialFullName);
  const [phoneNumber, setPhoneNumber] = useState<string>(user?.phone || '');
  const [countryCode, setCountryCode] = useState<string>('US');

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

  // Use useMemo to recalculate images when user data changes
  const image = useMemo(() => {
    return (user?.images && user.images.length > 0)
      ? user.images.map((img: any) => normalizeImageSource(img)).filter((img: any) => img !== null)
      : [];
  }, [user?.images]);

  // Extract video thumbnails and paths - use useMemo to recalculate when user data changes
  const videoThumbnails = useMemo(() => {
    return (user?.videos && user.videos.length > 0)
      ? user.videos.map((v: any) => normalizeImageSource(v)).filter((img: any) => img !== null)
      : [];
  }, [user?.videos]);

  type DropdownItem = {
    id: string | number;
    title: string;
    style: ViewStyle;
  };
  

  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();

  // Track changed fields with their respective keys
  const [changedFields, setChangedFields] = useState<any>({});


  // Handle full name change
  const handleFullNameChange = (text: string) => {
    setFullName(text);
    if (text !== initialFullName) {
      setChangedFields((prev: any) => ({ ...prev, full_name: text }));
    } else {
      setChangedFields((prev: any) => {
        const { full_name, ...rest } = prev;
        return rest;
      });
    }
  };

  // Handle phone change
  const handlePhoneChange = (text: string | any) => {
    const phoneValue = typeof text === 'string' ? text : '';
    setPhoneNumber(phoneValue);
    if (phoneValue !== (user?.phone || '')) {
      setChangedFields((prev: any) => ({ ...prev, phone: phoneValue }));
    } else {
      setChangedFields((prev: any) => {
        const { phone, ...rest } = prev;
        return rest;
      });
    }
  };

  // Handle language modal open
  const [currentLanguageField, setCurrentLanguageField] = useState<string>('languages_spoken');
  
  const handleLanguageEditPress = (field: string = 'languages_spoken') => {
    setCurrentLanguageField(field);
    setLanguageModalVisible(true);
  };

  // Handle language save
  const handleLanguageSave = async (languages: string[]) => {
    try {
      await updateSingleField(currentLanguageField, languages);
      setLanguageModalVisible(false);
    } catch (error) {
      // Error is already handled in updateSingleField
    }
  };


  // Handle location edit
  const handleLocationEditPress = () => {
    // Extract location data from user.locations array
    const locationData = user?.locations?.[0] || {};
    setLocationInitialValues({
      city: locationData?.city || '',
      state: locationData?.state || '',
      zipCode: locationData?.zip_code || locationData?.zipCode || '',
      country: locationData?.country || '',
      address: locationData?.address || locationData?.name || '',
    });
    setLocationModalVisible(true);
  };

  // Handle location save
  const handleLocationSave = async (values: {
    city: string;
    state: string;
    zipCode: string;
    country: string;
    address: string;
  }) => {
    // Format location data as expected by API
    const locationPayload = [{
      city: values.city,
      state: values.state,
      zip_code: values.zipCode,
      country: values.country,
      address: values.address,
    }];
    
    try {
      await updateSingleField('locations', locationPayload);
      setLocationModalVisible(false);
    } catch (error) {
      // Error is already handled in updateSingleField
    }
  };

  // Helper function to update a single field via API
  const updateSingleField = async (field: string, value: any) => {
    try {
      // Show loader
      setIsUpdatingField(true);
      setUpdatingFieldName(getFieldDisplayName(field));
      
      let payload: any;

      // Check if it's an image field
      if (field === 'image' && value && value.uri) {
        // Use FormData for image
        const formData = new FormData();
        formData.append('image', {
          uri: value.uri,
          type: value.type || 'image/jpeg',
          name: value.name || `profile_${Date.now()}.jpg`,
        } as any);
        payload = formData;
      } else {
        // Use regular JSON for other fields
        const fieldPayload: any = {};
        if (Array.isArray(value)) {
          fieldPayload[field] = value;
        } else {
          fieldPayload[field] = value;
        }
        payload = fieldPayload;
      }

      const response = await updateProfile(payload).unwrap();
      console.log('Profile updated successfully:', response);
      
      // Hide loader
      setIsUpdatingField(false);
      setUpdatingFieldName('');
      
      // Refetch profile data to get updated values
      const refetchResult = await refetchProfile();
      
      // If it's an image update, clear local profileImage state so it uses fresh API data
      if (field === 'image') {
        setProfileImage(null);
      }
      
      // Show success dialog (don't navigate on close for single-field updates)
      setShouldNavigateOnClose(false);
      setDialogVisible(true);
      
      // Also update changedFields to track it
      setChangedFields((prev: any) => ({ ...prev, [field]: value }));
      
      return response;
    } catch (error: any) {
      // Hide loader on error
      setIsUpdatingField(false);
      setUpdatingFieldName('');
      console.error('Failed to update profile:', error);
      
      // Extract error message from API response
      let errorMsg = 'Failed to update profile. Please try again.';
      
      if (error?.data) {
        // Try to get message from error.data.message
        if (error.data.message) {
          errorMsg = error.data.message;
        }
        // Try to get message from error.data.errors (validation errors)
        else if (error.data.errors) {
          const errors = error.data.errors;
          // Get first error message from the errors object
          const firstErrorKey = Object.keys(errors)[0];
          if (firstErrorKey && Array.isArray(errors[firstErrorKey]) && errors[firstErrorKey].length > 0) {
            errorMsg = errors[firstErrorKey][0];
          } else if (firstErrorKey && typeof errors[firstErrorKey] === 'string') {
            errorMsg = errors[firstErrorKey];
          }
        }
      } else if (error?.message) {
        errorMsg = error.message;
      }
      
      // Show error in DialogBox
      setErrorMessage(errorMsg);
      setErrorDialogVisible(true);
      
      throw error;
    }
  };

  // Helper to get display name for field
  const getFieldDisplayName = (field: string): string => {
    const fieldNames: Record<string, string> = {
      'image': 'Profile Picture',
      'about': 'About',
      'about_match': 'What are you looking for',
      'do_you_drink': 'Drinking Preference',
      'do_you_smoke_cigarettes': 'Smoking Preference',
      'do_you_smoke_week': 'Weed Smoking Preference',
      'do_you_excercise': 'Exercise Preference',
      'do_you_have_any_pets': 'Pets',
      'communication_style': 'Communication Style',
      'education_level': 'Education Level',
      'zodiac_sign': 'Zodiac Sign',
      'has_children': 'Children',
      'religion': 'Religion',
      'political_views': 'Political Views',
      'occupation': 'Occupation',
      'hobbies': 'Hobbies',
    };
    return fieldNames[field] || 'Profile';
  };

  const handleprofile = async () => {
    try {
      // Only make API call if there are changes
      if (Object.keys(changedFields).length === 0) {
        setDialogVisible(true);
        return;
      }

      // Show loader
      setIsUpdatingField(true);
      setUpdatingFieldName('Profile');

      // Check if there's an image to upload
      const hasImage = changedFields.image;
      let payload: any;

      if (hasImage) {
        // Use FormData when there's an image
        const formData = new FormData();
        Object.keys(changedFields).forEach((key) => {
          if (key === 'image') {
            formData.append('image', {
              uri: changedFields.image.uri,
              type: changedFields.image.type || 'image/jpeg',
              name: changedFields.image.name || `profile_${Date.now()}.jpg`,
            } as any);
          } else {
            const value = changedFields[key];
            if (Array.isArray(value)) {
              formData.append(key, JSON.stringify(value));
            } else {
              formData.append(key, String(value));
            }
          }
        });
        payload = formData;
      } else {
        // Use regular JSON for other fields
        payload = changedFields;
      }

      const response = await updateProfile(payload).unwrap();
      console.log('Profile updated successfully:', response);
      
      // Hide loader
      setIsUpdatingField(false);
      setUpdatingFieldName('');
      
      // Refetch profile data to get updated values
      await refetchProfile();
      
      // Navigate on close for batch updates from main Update button
      setShouldNavigateOnClose(true);
      setDialogVisible(true);
    } catch (error) {
      // Hide loader on error
      setIsUpdatingField(false);
      setUpdatingFieldName('');
      console.error('Failed to update profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  const profileQuestions = [
    { id: '1', title: 'Do you drink?', answer: display(profile?.do_you_drink) },
    { id: '2', title: 'Do you smoke cigarettes?', answer: display(profile?.do_you_smoke_cigarettes) },
    { id: '3', title: 'Do you smoke weed?', answer: display(profile?.do_you_smoke_week) },
    { id: '4', title: 'Do you exercise?', answer: display(profile?.do_you_excercise) },
    { id: '5', title: 'Do you have any pets?', answer: display(profile?.do_you_have_any_pets) },
    { id: '6', title: 'What makes you, you?', answer: display(user?.about) },
    { id: '7', title: 'What\'s your communication style?', answer: display(profile?.communication_style) },
    { id: '8', title: 'What\'s your highest education level?', answer: display(profile?.education_level) },
    { id: '9', title: 'What languages do you speak?', answer: display(profile?.languages_spoken) },
    { id: '10', title: 'Who do you want to plan a date with?', answer: display(profile?.type_of_relationship) },
    { id: '11', title: "What's your zodiac sign?", answer: display(profile?.zodiac_sign) },
    { id: '12', title: 'Do you have children?', answer: display(profile?.has_children) },
    { id: '13', title: "What's your religion?", answer: display(profile?.religion) },
    { id: '14', title: 'What are your political views?', answer: display(profile?.political_views) },
    { id: '15', title: "What's your occupation?", answer: display(profile?.occupation) },
    { id: '16', title: 'Who I am looking to plan a date with?', answer: display(preferences?.gender) },
    { id: '17', title: "What's your ethnicity?", answer: display(profile?.ethnicity) },
    { id: '18', title: 'What languages do you prefer?', answer: display(user?.language) },
    { id: '19', title: "What's your relationship status?", answer: display(profile?.relationship_status) },
    { id: '20', title: "What's your body type?", answer: display(profile?.body_type) },
    { id: '21', title: "What's your height?", answer: display(profile?.height) },
  ];

  const renderQuestionItem = ({ item }: { item: any }) => {
    const getFilterOptions = (questionId: string) => {
      switch (questionId) {
        case '1': return { options: drinkingOptions, field: 'do_you_drink', heading: 'Do you drink?', isText: false };
        case '2': return { options: cigarettesSmokingOptions, field: 'do_you_smoke_cigarettes', heading: 'Do you smoke cigarettes?', isText: false };
        case '3': return { options: weedSmokingOptions, field: 'do_you_smoke_week', heading: 'Do you smoke weed?', isText: false };
        case '4': return { options: exerciseOptions, field: 'do_you_excercise', heading: 'Do you exercise?', isText: false };
        case '5': return { options: petsOptions, field: 'do_you_have_any_pets', heading: 'Do you have any pets?', isText: false };
        case '6': return { field: 'about', heading: 'What makes you, you?', isText: true };
        case '7': return { options: communicationStyleOptions, field: 'communication_style', heading: "What's your communication style?", multiSelect: true, isText: false };
        case '8': return { options: educationOptions, field: 'education_level', heading: "What's your highest education level?", isText: false };
        case '9': return { field: 'languages_spoken', heading: 'What languages do you speak?', isLanguage: true };
        case '10': return { field: 'type_of_relationship', heading: 'Who do you want to plan a date with?', isText: true };
        case '11': return { options: zodiacSignOptions, field: 'zodiac_sign', heading: "What's your zodiac sign?", isText: false };
        case '12': return { options: childrenOptions, field: 'has_children', heading: 'Do you have children?', isText: false };
        case '13': return { options: religionOptions, field: 'religion', heading: "What's your religion?", isText: false };
        case '14': return { options: politicalViewsOptions, field: 'political_views', heading: 'What are your political views?', isText: false };
        case '15': return { options: occupationOptions, field: 'occupation', heading: "What's your occupation?", isText: false };
        case '17': return { field: 'ethnicity', heading: "What's your ethnicity?", isText: true };
        case '18': return { field: 'language', heading: 'What languages do you prefer?', isLanguage: true };
        case '19': return { field: 'relationship_status', heading: "What's your relationship status?", isText: true };
        case '20': return { field: 'body_type', heading: "What's your body type?", isText: true };
        case '21': return { field: 'height', heading: "What's your height?", isText: true };
        default: return null;
      }
    };

    const filterConfig = getFilterOptions(item.id);
    
    return (
      <View>
        <Row style={{ alignItems: 'center' }}>
          <Text family="PlusJakartaSans" style={styles.sectionHeader}>
            {item.title}
          </Text>
          {item.image && (
            <TouchableOpacity>
              <SafeImage source={item.image} style={styles.flagIcon} />
            </TouchableOpacity>
          )}
          {filterConfig && (
            <TouchableOpacity onPress={() => {
              if (filterConfig.isLanguage) {
                handleLanguageEditPress(filterConfig.field);
              } else if (filterConfig.isText) {
                handleTextEditPress(
                  filterConfig.field,
                  filterConfig.heading,
                  profile?.[filterConfig.field] || user?.[filterConfig.field] || ''
                );
              } else if (filterConfig.options) {
                handleEditPress(
                  filterConfig.field,
                  filterConfig.heading,
                  filterConfig.options,
                  profile?.[filterConfig.field] || null
                );
              }
            }}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          )}
        </Row>
        {item.answer ? (
          <Text family="PlusJakartaSans" style={styles.question}>
            {filterConfig?.isLanguage && filterConfig.field === 'languages_spoken' && Array.isArray(user?.languages_spoken) && user.languages_spoken.length > 0
              ? user.languages_spoken.join(', ')
              : filterConfig?.isLanguage && filterConfig.field === 'language' 
                ? (Array.isArray(user?.language) && user.language.length > 0
                  ? user.language.join(', ')
                  : typeof user?.language === 'string' && user.language
                  ? user.language
                  : item.answer)
              : item.answer}
          </Text>
        ) : null}
      </View>
    );
  };

  // Determine dynamic profile image - updates when user data changes
  const profileImageSource = useMemo(() => {
    if (profileImage) {
      return { uri: profileImage.uri };
    }
    try {
      if (user?.image) {
        if (typeof user.image === 'string' && user.image.trim() !== '') {
          return { uri: user.image.trim() };
        } else if (typeof user.image === 'object') {
          const path = user.image?.path || user.image?.url;
          if (path && typeof path === 'string' && path.trim() !== '') {
            return { uri: path.trim() };
          }
        }
      } else if (Array.isArray(user?.images) && user.images.length > 0) {
        const first = user.images[0];
        const normalized = normalizeImageSource(first);
        if (normalized) {
          return normalized;
        }
      }
    } catch (e) {
      // keep null on any error
    }
    return null;
  }, [user?.image, user?.images, profileImage]);
  
  // Reset profileImage when user data is refetched (so it uses the new image from API)
  useEffect(() => {
    if (apiUser?.image && !profileImage) {
      // User data was refetched, clear local profileImage so it uses API data
      // This ensures the updated image from API is shown
    }
  }, [apiUser?.image]);

  // Handle profile image picker
  const handleProfileImagePress = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', 'Camera', 'Photo Library'],
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex === 1) {
            openCamera();
          } else if (buttonIndex === 2) {
            openGallery();
          }
        }
      );
    } else {
      Alert.alert(
        'Select Image',
        'Choose an option',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Camera', onPress: openCamera },
          { text: 'Photo Library', onPress: openGallery },
        ]
      );
    }
  };

  const openCamera = async () => {
    try {
      const image = await ImagePicker.openCamera({
        width: 300,
        height: 300,
        cropping: true,
        compressImageQuality: 0.8,
      });
      const file = {
        uri: image.path,
        name: image.filename || `profile_${Date.now()}.jpg`,
        type: image.mime || 'image/jpeg',
      };
      setProfileImage(file);
      // Call API immediately for profile image
      await updateSingleField('image', file);
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        console.log('Error opening camera:', error);
      }
    }
  };

  const openGallery = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        compressImageQuality: 0.8,
      });
      const file = {
        uri: image.path,
        name: image.filename || `profile_${Date.now()}.jpg`,
        type: image.mime || 'image/jpeg',
      };
      setProfileImage(file);
      // Call API immediately for profile image
      await updateSingleField('image', file);
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        console.log('Error opening gallery:', error);
      }
    }
  };

  // Handle filter modal for edit icons
  const handleEditPress = (field: string, heading: string, options: string[], initialValue?: any) => {
    setCurrentFilterField(field);
    setCurrentFilterHeading(heading);
    setCurrentFilterOptions(options);
    setCurrentFilterInitialValue(initialValue || null);
    setFilterModalVisible(true);
  };

  const handleFilterSelect = async (selected: string | string[] | null) => {
    if (currentFilterField && selected !== null) {
      try {
        // Call API immediately with just this field
        await updateSingleField(currentFilterField, selected);
        setFilterModalVisible(false);
      } catch (error) {
        // Error is already handled in updateSingleField
        // Keep modal open on error so user can try again
      }
    } else {
      setFilterModalVisible(false);
    }
  };

  // Handle text input modal for text fields
  const handleTextEditPress = (field: string, heading: string, initialValue?: string) => {
    setCurrentTextField(field);
    setCurrentTextHeading(heading);
    setCurrentTextInitialValue(initialValue || '');
    setTextInputModalVisible(true);
  };

  const handleTextSave = async (value: string) => {
    if (currentTextField) {
      try {
        // Call API immediately with just this field
        await updateSingleField(currentTextField, value);
        setTextInputModalVisible(false);
        // Update the initial value for the modal in case user opens it again
        setCurrentTextInitialValue(value);
      } catch (error) {
        // Error is already handled in updateSingleField
        // Keep modal open on error so user can try again
      }
    } else {
      setTextInputModalVisible(false);
    }
  };

  return (
    <AppWrapper
      scroll
      contentContainerStyle={{ paddingTop: '2%', paddingHorizontal: 0 }}>

      <TouchableOpacity onPress={handleProfileImagePress} style={{ alignSelf: 'center' }}>
        {profileImageSource ? (
          <SafeImage source={profileImageSource} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.naContainer]}>
            <Image source={images.icons.person} style={styles.personIcon} />
          </View>
        )}
      </TouchableOpacity>

      <View style={styles.container}>

        <Row justify='space-between' style={{ paddingHorizontal: '5%' }}>
          <View style={{ marginLeft: widthPixel(10) }}>
            <View>
              <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.label}>Username:</Text>
              <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.value}>{display(user?.username)}</Text>
            </View>
          </View>
          <View>
            <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.label}>Email Address:</Text>
            <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.value}>{display(user?.email)}</Text>
          </View>
        </Row>
        <View style={{ paddingHorizontal: '5%' }}>

          <InputField
            returnKeyType="next"
            label="Full Name"
            value={fullName}
            onChangeText={handleFullNameChange}
            placeholderTextColor={colors.darkBlue}
            required
          />
          <PhoneNumberTextInput
            value={phoneNumber}
            onChangeText={handlePhoneChange}
            onChangeCountry={(countryCode: string | any, callingCode: string | any) => {
              const code = typeof countryCode === 'string' ? countryCode : '';
              setCountryCode(code);
            }}
            onBlur={() => {}}
            placeholder="Enter phone #"
          />

          <View style={styles.divder}></View>

          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              About
            </Text>
            <TouchableOpacity onPress={() => handleTextEditPress('about', 'About', user?.about || '')}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            {display(user?.about)}
          </Text>
          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              Location
            </Text>
            <TouchableOpacity onPress={handleLocationEditPress}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            {Array.isArray(user?.locations) && user.locations.length
              ? user.locations.map((l: any) => l?.city || l).join(', ')
              : 'N/A'}
          </Text>
          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              Explore your hobbies and interests
            </Text>
            <TouchableOpacity onPress={() => handleEditPress(
              'hobbies',
              'Hobbies and Interests',
              hobbiesOptions,
              [
                ...(profile?.outdoor_and_sports_hobbies || []),
                ...(profile?.artistic_and_creative_hobbies || []),
                ...(profile?.intellectual_and_educational_hobbies || []),
                ...(profile?.culinary_and_lifestyle_hobbies || []),
                ...(profile?.fitness_and_wellness_hobbies || []),
                ...(profile?.adventure_and_exploration_hobbies || []),
                ...(profile?.technology_and_gaming_hobbies || []),
                ...(profile?.social_and_community_hobbies || []),
              ]
            )}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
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
            ].length > 0 ? (
              [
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
                  <Text style={styles.bulletPoint}>•</Text>
                  <Text family="PlusJakartaSans" style={styles.hobbyText}>
                    {hobby}
                  </Text>
                </View>
              ))
            ) : (
              <Text family="PlusJakartaSans" style={styles.question}>N/A</Text>
            )}
          </View>

          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              What are you looking for?
            </Text>
            <TouchableOpacity onPress={() => handleTextEditPress('about_match', 'What are you looking for?', user?.about_match || '')}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            {display(user?.about_match)}
          </Text>

          <Header heading="Lets talk about lifestyle habits" headingSize={22} />

          <FlatList
            data={profileQuestions}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            renderItem={renderQuestionItem}
          />

          <View style={styles.divder}></View>
        </View>
        {image.length > 0 ? (
          <>
            <ImageGallery
              title="Images"
              source={image}
              samllIcon={images.icons.pen}
              showDeleteIcon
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
            samllIcon={images.icons.pen}
            title="Videos"
            source={videoThumbnails}
            onPlayPress={index => console.log('Play video at index:', index)}
            showDelete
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
        <Row style={{ paddingHorizontal: '5%' }}>
          <Text family="PlusJakartaSans" size={14} style={styles.title1}>
            Audio
          </Text>
          <TouchableOpacity onPress={() => {
            Alert.alert('Edit Audio', 'This feature will be implemented');
          }}>
            <Image source={images.icons.pen} style={styles.flagIcon} />
          </TouchableOpacity>
        </Row>
        {user?.audio?.path ? (
          <Row style={{ paddingHorizontal: '5%' }}>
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
          <View style={{ paddingHorizontal: '5%' }}>
            <Text family="PlusJakartaSans" style={styles.naMessage}>
              No audio uploaded yet
            </Text>
          </View>
        )}

        <Button
          text={isUpdating ? "Updating..." : "Update"}
          style={{
            width: '95%',
            height: heightPixel(56),
          }}
          onPress={handleprofile}
          disabled={isUpdating}
        />
      </View>
      <DialogBox
        visible={isDialogVisible}
        onClose={() => {
          setDialogVisible(false);
          if (shouldNavigateOnClose) {
            goBack();
          }
        }}
        heading="Successful"
        subheading="Profile has been updated successfully!"
        status="correct"
      />
      
      <DialogBox
        visible={isErrorDialogVisible}
        onClose={() => setErrorDialogVisible(false)}
        heading="Error"
        subheading={errorMessage}
        status="warning"
        button={[
          {
            text: 'Ok',
            onPress: () => setErrorDialogVisible(false),
          },
        ]}
      />
      
      <FilterValueSelectionPopup
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        heading={currentFilterHeading}
        subheading=""
        options={currentFilterOptions}
        initialValue={currentFilterInitialValue}
        onSelect={handleFilterSelect}
      />
      
      <TextInputModal
        visible={textInputModalVisible}
        onClose={() => setTextInputModalVisible(false)}
        heading={currentTextHeading}
        initialValue={currentTextInitialValue}
        onSave={handleTextSave}
        multiline={true}
        placeholder="Enter text..."
      />
      
      <LocationInputModal
        visible={locationModalVisible}
        onClose={() => setLocationModalVisible(false)}
        heading="Edit Location"
        initialValues={locationInitialValues}
        onSave={handleLocationSave}
      />
      
      <LanguageSelectionModal
        visible={languageModalVisible}
        onClose={() => setLanguageModalVisible(false)}
        heading="Select Languages"
        initialValue={
          currentLanguageField === 'languages_spoken'
            ? (Array.isArray(user?.languages_spoken) && user.languages_spoken.length > 0 ? user.languages_spoken : [])
            : (Array.isArray(user?.language) && user.language.length > 0 ? user.language : (typeof user?.language === 'string' ? [user.language] : []))
        }
        onSave={handleLanguageSave}
      />
      
      {/* Midscreen Loader */}
      <Modal
        visible={isUpdatingField}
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
                color: colors.darkBlue || '#242E49'
              }}>
              Updating {updatingFieldName}...
            </Text>
          </View>
        </View>
      </Modal>
    </AppWrapper>
  );
};

export default EditProfile;
