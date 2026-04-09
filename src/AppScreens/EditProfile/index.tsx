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
import VideoPlayerModal from '../../Components/Popups/VideoPlayerModal';
import ImageViewerModal from '../../Components/Popups/ImageViewerModal';
import Button from '../../Components/Button';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import PhoneNumberTextInput from '../../Components/Phone';
import Dropdown from '../../Components/DropDown';
import GenderCard from '../../Components/GenderCard';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { goBack, navigate } from '../../Utils/navigation';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import { useUpdateProfileMutation, useGetUserProfileQuery, useUpdateProfileMediaMutation } from '../../Redux/Apis/User';
import SafeImage from '../../Components/SafeImage';
import TrackPlayer, { useProgress, usePlaybackState, Capability, State, Event } from 'react-native-track-player';
import WaveformVisualizer from '../../Components/WaveformVisualizer';
import ImagePicker from 'react-native-image-crop-picker';
import { FilterValueSelectionPopup } from '../../Components/Popups/FilterValueSelectionPopup';
import { TextInputModal } from '../../Components/Popups/TextInputModal';
import { LocationInputModal } from '../../Components/Popups/LocationInputModal';
import { LanguageSelectionModal } from '../../Components/Popups/LanguageSelectionModal';
import { HeightSliderModal } from '../../Components/Popups/HeightSliderModal';
import { useTranslation } from 'react-i18next';
import {
  drinkingOptions,
  cigarettesSmokingOptions,
  weedSmokingOptions,
  exerciseOptions,
  petsOptions,
  whatMakesThemOptions,
  communicationStyleOptions,
  loveLanguageOptions,
  educationOptions,
  zodiacSignOptions,
  childrenOptions,
  politicalViewsOptions,
  religionOptions,
  occupationOptions,
  hobbiesOptions,
} from '../../Utils/data';

// Relationship type options
const relationshipTypeOptions = [
  'Serious relationship',
  'Marriage',
  'Casual dating',
  'Platonic friendships',
  'Nothing serious',
  'Monogamous',
  'Open to anything',
  'Non-monogamous',
  'No strings attached',
  'Other',
];

// Gender preference options (Who am I looking to plan date with)
const genderPreferenceOptions = [
  'Man',
  'Woman',
  'Non Binary',
  'Gender fluid',
  'Non binary men',
  'Non binary women',
  'Pansexual',
];

// Ethnicity options
const ethnicityOptions = [
  'Asian',
  'Black/African Descent',
  'Caribbean',
  'Caucasian/White',
  'East Indian',
  'Hispanic/latino',
  'Middle Eastern',
  'Mixed race',
  'Native American',
  'Pacific Islander',
  'South Asian',
  'Other',
];

// Relationship status options
const relationshipStatusOptions = [
  'Married',
  'Divorced',
  'Widowed',
  'Separated',
  'Single',
  'In a relationship',
  'Prefer not to say',
];

// Body type options
const bodyTypeOptions = [
  'Slim',
  'Athletic',
  'Average',
  'Curvy',
  'Full figured',
  'Petite',
  'Heavy set',
];

// Helper to convert decimal height (e.g., 5.9) to feet and inches string (e.g., "5'9"")
// N/A is translated inside component via t('profile:myProfile.na')
const decimalToFeetInches = (decimal: number | string, na: string): string => {
  if (decimal == null) return na;
  const numValue = typeof decimal === 'string' ? parseFloat(decimal) : decimal;
  if (isNaN(numValue) || numValue <= 0) return na;
  const feet = Math.floor(numValue);
  const inches = Math.round((numValue - feet) * 12);
  return `${feet}'${inches}"`;
};

// Helper to convert height input to decimal format
// Accepts: "5'9"", "5'9", "5.75" (decimal feet), "69" (inches), etc.
const parseHeightToDecimal = (heightInput: string): number | null => {
  if (!heightInput || typeof heightInput !== 'string') return null;
  
  const cleaned = heightInput.trim();
  
  // Try to parse as a simple decimal number first (e.g., "5.75" or "5.9")
  const decimalMatch = cleaned.match(/^(\d+\.?\d*)$/);
  if (decimalMatch) {
    const decimalValue = parseFloat(decimalMatch[1]);
    // If it's a reasonable decimal (between 3 and 8 feet), treat as feet.decimal
    if (!isNaN(decimalValue) && decimalValue >= 3 && decimalValue <= 8) {
      return decimalValue;
    }
    // If it's a larger number (like 60-84), treat as inches
    if (!isNaN(decimalValue) && decimalValue >= 36 && decimalValue <= 96) {
      return decimalValue / 12;
    }
  }
  
  // Try to match feet'inches" format: "5'9"", "5'9", "5' 9", "5 9", etc.
  const feetInchesMatch = cleaned.match(/(\d+)[\s']*(\d+)?/);
  if (feetInchesMatch) {
    const feet = parseInt(feetInchesMatch[1], 10);
    const inches = feetInchesMatch[2] ? parseInt(feetInchesMatch[2], 10) : 0;
    
    if (!isNaN(feet) && !isNaN(inches) && feet >= 0 && inches >= 0 && inches < 12) {
      return feet + inches / 12;
    }
  }
  
  return null;
};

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

type LookingForGender = 'man' | 'woman' | 'nonbinary';

const EditProfile = () => {
  const { t } = useTranslation(['onboarding', 'profile']);
  const route = useRoute<any>();
  const routeUser = route?.params?.user;
  
  // Get fresh profile data from API (this will update when refetched)
  const { data: profileData, isLoading: isProfileLoading, refetch: refetchProfile } = useGetUserProfileQuery();
  
  // Refetch profile data when screen comes into focus (e.g., after audio upload)
  useFocusEffect(
    useCallback(() => {
      refetchProfile();
    }, [refetchProfile])
  );
  
  // Use fresh data from API if available, otherwise fallback to route params
  const apiUser = profileData?.data;
  const user = apiUser || routeUser;
  const profile = user?.profile ?? {};
  const preferences = user?.preferences ?? {};
  
  // Helper function to parse and flatten language arrays
  const parseLanguages = (langData: any): string[] => {
    if (!langData) return [];
    
    // If it's already a simple array of strings, return it
    if (Array.isArray(langData)) {
      const flattened: string[] = [];
      langData.forEach((item: any) => {
        if (typeof item === 'string') {
          // Try to parse as JSON first (handles cases like "["English","Chinese","Czech"]")
          try {
            const parsed = JSON.parse(item);
            if (Array.isArray(parsed)) {
              flattened.push(...parsed.filter((lang: any) => typeof lang === 'string' && lang.trim()));
            } else if (typeof parsed === 'string' && parsed.trim()) {
              flattened.push(parsed.trim());
            }
          } catch {
            // Not JSON, treat as comma-separated string or single language
            const trimmed = item.trim();
            if (trimmed) {
              // Check if it contains commas (comma-separated list)
              if (trimmed.includes(',')) {
                trimmed.split(',').forEach((lang: string) => {
                  const cleanLang = lang.trim();
                  if (cleanLang) flattened.push(cleanLang);
                });
              } else {
                flattened.push(trimmed);
              }
            }
          }
        }
      });
      // Remove duplicates and return
      return Array.from(new Set(flattened));
    }
    
    // If it's a string, try to parse it
    if (typeof langData === 'string') {
      try {
        const parsed = JSON.parse(langData);
        if (Array.isArray(parsed)) {
          return Array.from(new Set(parsed.filter((lang: any) => typeof lang === 'string' && lang.trim())));
        }
      } catch {
        // Not JSON, treat as comma-separated string
        return langData.split(',').map((lang: string) => lang.trim()).filter((lang: string) => lang);
      }
    }
    
    return [];
  };

  const display = (v: any) => (v === null || v === undefined || v === '' ? t('profile:myProfile.na') : Array.isArray(v) ? (v.length ? v.join(', ') : t('profile:myProfile.na')) : String(v));
  
  // Helper to get display value for language field (parses mixed format)
  const getLanguageDisplay = (langData: any) => {
    const parsed = parseLanguages(langData);
    return parsed.length > 0 ? parsed.join(', ') : t('profile:myProfile.na');
  };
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
  
  // Height modal states
  const [heightModalVisible, setHeightModalVisible] = useState(false);
  const [currentHeight, setCurrentHeight] = useState<number>(4.1);
  
  // "What are you looking for" card modal states
  const [lookingForModalVisible, setLookingForModalVisible] = useState(false);
  const [selectedLookingFor, setSelectedLookingFor] = useState<LookingForGender | null>(null);
  
  // Profile image state
  const [profileImage, setProfileImage] = useState<any>(null);
  
  // Media upload states (pending until Update button is clicked)
  const [pendingImages, setPendingImages] = useState<any[]>([]);
  const [pendingVideos, setPendingVideos] = useState<any[]>([]);
  const [deletedImageIds, setDeletedImageIds] = useState<string[]>([]);
  const [deletedVideoIds, setDeletedVideoIds] = useState<string[]>([]);
  const [isAudioDeleted, setIsAudioDeleted] = useState<boolean>(false);
  
  // Image viewer state
  const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);
  
  // Video player state
  const [selectedVideoUri, setSelectedVideoUri] = useState<string | null>(null);
  const [isVideoModalVisible, setIsVideoModalVisible] = useState(false);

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
      audioUrlRef.current = null;
      setIsAudioLoaded(false);
      setHasEnded(false);
    };
  }, [user?.id]);

  // Audio player state - declare before useCallback
  const [hasEnded, setHasEnded] = useState(false);
  const [isAudioLoaded, setIsAudioLoaded] = useState(false);
  const trackIdRef = useRef<string | null>(null);
  const audioUrlRef = useRef<string | null>(null);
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
      if (!user?.audio?.path) {
        // Reset audio state if no audio
        trackIdRef.current = null;
        audioUrlRef.current = null;
        setIsAudioLoaded(false);
        return;
      }

      const audioUrl = user.audio.path;
      const trackId = `profile-audio-${user.id}`;
      const currentTrackId = trackIdRef.current;
      const currentAudioUrl = audioUrlRef.current;
      
      // If audio URL changed (new upload), reset and reload
      if (currentAudioUrl && currentAudioUrl !== audioUrl) {
        trackIdRef.current = null;
        audioUrlRef.current = null;
        setIsAudioLoaded(false);
        await TrackPlayer.reset();
      }
      
      // If already loaded with same audio URL, don't reload
      if (currentAudioUrl === audioUrl && currentTrackId === trackId) return;

      try {
        await TrackPlayer.reset();
        await TrackPlayer.add({
          id: trackId,
          url: audioUrl,
          title: t('profile:myProfile.profileAudio'),
          artist: user.full_name || t('profile:myProfile.user'),
        });

        trackIdRef.current = trackId;
        audioUrlRef.current = audioUrl;
        setIsAudioLoaded(true);
        setHasEnded(false);
      } catch (error) {
        console.error('Failed to load audio track:', error);
        trackIdRef.current = null;
        audioUrlRef.current = null;
        setIsAudioLoaded(false);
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
          title: t('profile:myProfile.profileAudio'),
          artist: user.full_name || t('profile:myProfile.user'),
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

  // Use useMemo to recalculate images when user data changes, including pending images
  const image = useMemo(() => {
    const userImages = (user?.images && user.images.length > 0)
      ? user.images
          .filter((img: any) => !deletedImageIds.includes(img?.id?.toString()))
          .map((img: any) => normalizeImageSource(img))
          .filter((img: any) => img !== null)
      : [];
    
    // Add pending images (newly selected but not yet uploaded)
    const pendingImageSources = pendingImages.map((img: any) => ({ uri: img.uri }));
    
    return [...userImages, ...pendingImageSources];
  }, [user?.images, pendingImages, deletedImageIds]);

  // Extract video thumbnails and paths - use useMemo to recalculate when user data changes, including pending videos
  // Also store a mapping of thumbnail index to video object for delete operations
  const { videoThumbnails, videoIndexMapping } = useMemo(() => {
    // Filter out deleted videos
    const filteredUserVideos = (user?.videos && user.videos.length > 0)
      ? user.videos.filter((v: any) => !deletedVideoIds.includes(v?.id?.toString()))
      : [];
    
    // Map to thumbnails and create index mapping
    const thumbnails: any[] = [];
    const mapping: Array<{ type: 'user' | 'pending'; index: number; video?: any }> = [];
    
    // Add user video thumbnails
    filteredUserVideos.forEach((video: any) => {
      const normalized = normalizeImageSource(video);
      if (normalized !== null) {
        thumbnails.push(normalized);
        mapping.push({ type: 'user' as const, index: -1, video });
      }
    });
    
    // Add pending videos
    pendingVideos.forEach((video: any, pendingIndex: number) => {
      thumbnails.push({ uri: video.uri });
      mapping.push({ type: 'pending' as const, index: pendingIndex });
    });
    
    return { videoThumbnails: thumbnails, videoIndexMapping: mapping };
  }, [user?.videos, pendingVideos, deletedVideoIds]);

  type DropdownItem = {
    id: string | number;
    title: string;
    style: ViewStyle;
  };
  

  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
  const [updateProfileMedia, { isLoading: isUploadingMedia }] = useUpdateProfileMediaMutation();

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
      // For 'language' field (preferences), API expects a comma-separated string
      // For 'languages_spoken', API expects an array
      if (currentLanguageField === 'language') {
        // Convert array to comma-separated string for language preference
        const languageValue = languages.length > 0 ? languages.join(', ') : '';
        await updateSingleField(currentLanguageField, languageValue);
      } else {
        // languages_spoken is always an array
        await updateSingleField(currentLanguageField, languages);
      }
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
      latitude: typeof locationData?.latitude === 'number' ? locationData.latitude : undefined,
      longitude: typeof locationData?.longitude === 'number' ? locationData.longitude : undefined,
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
    latitude: number;
    longitude: number;
  }) => {
    // Format location data as expected by API
    const locationPayload = [{
      address: values.address,
      city: values.city,
      state: values.state,
      country: values.country,
      latitude: values.latitude,
      longitude: values.longitude,
      type: 'primary',
      zip_code: values.zipCode,
    }];
    
    try {
      await updateSingleField('address', locationPayload);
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
      setUpdatingFieldName(getFieldDisplayName(field) || t('profile:myProfile.profile'));
      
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
      } else if (field === 'preferences' && typeof value === 'object' && value.preferences) {
        // Handle preferences object (for gender field) - value is already { preferences: { gender: ... } }
        payload = value;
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
      let errorMsg = t('profile:editProfile.failedToUpdate');
      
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

  const editProfileFieldKeys = { image: 1, about: 1, about_match: 1, do_you_drink: 1, do_you_smoke_cigarettes: 1, do_you_smoke_week: 1, do_you_excercise: 1, do_you_have_any_pets: 1, communication_style: 1, education_level: 1, zodiac_sign: 1, has_children: 1, religion: 1, political_views: 1, occupation: 1, hobbies: 1, address: 1, height: 1, preferences: 1 } as const;
  // Helper to get display name for field
  const getFieldDisplayName = (field: string): string => {
    const key = field as keyof typeof editProfileFieldKeys;
    if (editProfileFieldKeys[key]) {
      return t(`profile:editProfile.fieldNames.${key}`);
    }
    return t('profile:editProfile.fieldNames.profile');
  };

  const handleprofile = async () => {
    try {
      const hasProfileChanges = Object.keys(changedFields).length > 0;
      const hasMediaChanges = pendingImages.length > 0 || pendingVideos.length > 0 || deletedImageIds.length > 0 || deletedVideoIds.length > 0;
      
      // Only make API call if there are changes
      if (!hasProfileChanges && !hasMediaChanges) {
        setDialogVisible(true);
        return;
      }

      // Show loader
      setIsUpdatingField(true);
      setUpdatingFieldName(t('profile:myProfile.profile'));

      // First, update profile fields (if any)
      if (hasProfileChanges) {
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

        await updateProfile(payload).unwrap();
      }
      
      // Then, handle media uploads/deletions if any
      if (hasMediaChanges) {
        const mediaFormData = new FormData();
        
        // Add new images
        if (pendingImages.length > 0) {
          pendingImages.forEach((img, index) => {
            mediaFormData.append(`images[${index}][privacy_type]`, 'public');
            mediaFormData.append(`images[${index}][index]`, String(index + 1));
            mediaFormData.append(`images[${index}]`, {
              uri: img.uri,
              type: img.type || 'image/jpeg',
              name: img.name || `image_${index}_${Date.now()}.jpg`,
            } as any);
          });
        }
        
        // Add new videos
        if (pendingVideos.length > 0) {
          pendingVideos.forEach((video, index) => {
            mediaFormData.append(`videos[${index}][privacy_type]`, 'public');
            mediaFormData.append(`videos[${index}][index]`, String(index + 1));
            mediaFormData.append(`videos[${index}]`, {
              uri: video.uri,
              type: video.type || 'video/mp4',
              name: video.name || `video_${index}_${Date.now()}.mp4`,
            } as any);
          });
        }
        
        // Add deleted image IDs
        if (deletedImageIds.length > 0) {
          mediaFormData.append('delete_image_ids', JSON.stringify(deletedImageIds));
        }
        
        // Add deleted video IDs
        if (deletedVideoIds.length > 0) {
          mediaFormData.append('delete_video_ids', JSON.stringify(deletedVideoIds));
        }
        
        await updateProfileMedia(mediaFormData).unwrap();
        
        // Clear pending media after successful upload
        setPendingImages([]);
        setPendingVideos([]);
        setDeletedImageIds([]);
        setDeletedVideoIds([]);
      }
      
      console.log('Profile updated successfully');
      
      // Hide loader
      setIsUpdatingField(false);
      setUpdatingFieldName('');
      
      // Refetch profile data to get updated values
      await refetchProfile();
      
      // Navigate on close for batch updates from main Update button
      setShouldNavigateOnClose(true);
      setDialogVisible(true);
    } catch (error: any) {
      // Hide loader on error
      setIsUpdatingField(false);
      setUpdatingFieldName('');
      console.error('Failed to update profile:', error);
      
      // Extract error message
      let errorMsg = t('profile:editProfile.failedToUpdate');
      if (error?.data?.message) {
        errorMsg = error.data.message;
      } else if (error?.data?.errors) {
        const errors = error.data.errors;
        const firstErrorKey = Object.keys(errors)[0];
        if (firstErrorKey && Array.isArray(errors[firstErrorKey]) && errors[firstErrorKey].length > 0) {
          errorMsg = errors[firstErrorKey][0];
        }
      }
      
      setErrorMessage(errorMsg);
      setErrorDialogVisible(true);
    }
  };

  const profileQuestions = useMemo(() => [
    { id: '1', title: t('profile:viewProfile.questions.doYouDrink'), answer: display(profile?.do_you_drink) },
    { id: '2', title: t('profile:viewProfile.questions.doYouSmokeCigarettes'), answer: display(profile?.do_you_smoke_cigarettes) },
    { id: '3', title: t('profile:viewProfile.questions.doYouSmokeWeed'), answer: display(profile?.do_you_smoke_week) },
    { id: '4', title: t('profile:viewProfile.questions.doYouExercise'), answer: display(profile?.do_you_excercise) },
    { id: '5', title: t('profile:viewProfile.questions.doYouHavePets'), answer: display(profile?.do_you_have_any_pets) },
    { id: '6', title: t('profile:viewProfile.questions.whatMakesYouYou'), answer: display(user?.about) },
    { id: '7', title: t('profile:viewProfile.questions.communicationStyle'), answer: display(profile?.communication_style) },
    { id: '8', title: t('profile:viewProfile.questions.educationLevel'), answer: display(profile?.education_level) },
    { id: '22', title: t('profile:viewProfile.questions.loveLanguage'), answer: display(profile?.love_language) },
    { id: '9', title: t('profile:viewProfile.questions.languagesSpoken'), answer: display(profile?.languages_spoken) },
    { id: '10', title: t('profile:viewProfile.questions.whoToPlanDateWith'), answer: display(profile?.type_of_relationship) },
    { id: '11', title: t('profile:viewProfile.questions.zodiacSign'), answer: display(profile?.zodiac_sign) },
    { id: '12', title: t('profile:viewProfile.questions.hasChildren'), answer: display(profile?.has_children) },
    { id: '13', title: t('profile:viewProfile.questions.religion'), answer: display(profile?.religion) },
    { id: '14', title: t('profile:viewProfile.questions.politicalViews'), answer: display(profile?.political_views) },
    { id: '15', title: t('profile:viewProfile.questions.occupation'), answer: display(profile?.occupation) },
    { id: '16', title: t('profile:viewProfile.questions.whoLookingToPlanDateWith'), answer: display(preferences?.gender) },
    { id: '17', title: t('profile:viewProfile.questions.ethnicity'), answer: display(profile?.ethnicity) },
    { id: '19', title: t('profile:viewProfile.questions.relationshipStatus'), answer: display(profile?.relationship_status) },
    { id: '20', title: t('profile:viewProfile.questions.bodyType'), answer: display(profile?.body_type) },
    { id: '21', title: t('onboarding:options.heightQuestion'), answer: decimalToFeetInches(profile?.height ?? user?.height, t('profile:myProfile.na')) },
  ], [profile, user, preferences, t]);

  const renderQuestionItem = ({ item }: { item: any }) => {
    const getFilterOptions = (questionId: string) => {
      switch (questionId) {
        case '1': return { options: drinkingOptions, field: 'do_you_drink', heading: t('profile:viewProfile.questions.doYouDrink'), isText: false };
        case '2': return { options: cigarettesSmokingOptions, field: 'do_you_smoke_cigarettes', heading: t('profile:viewProfile.questions.doYouSmokeCigarettes'), isText: false };
        case '3': return { options: weedSmokingOptions, field: 'do_you_smoke_week', heading: t('profile:viewProfile.questions.doYouSmokeWeed'), isText: false };
        case '4': return { options: exerciseOptions, field: 'do_you_excercise', heading: t('profile:viewProfile.questions.doYouExercise'), isText: false };
        case '5': return { options: petsOptions, field: 'do_you_have_any_pets', heading: t('profile:viewProfile.questions.doYouHavePets'), isText: false };
        case '6': return { field: 'about', heading: t('profile:viewProfile.questions.whatMakesYouYou'), isText: true };
        case '7': return { options: communicationStyleOptions, field: 'communication_style', heading: t('profile:viewProfile.questions.communicationStyle'), multiSelect: true, isText: false };
        case '8': return { options: educationOptions, field: 'education_level', heading: t('profile:viewProfile.questions.educationLevel'), isText: false };
        case '22': return { options: loveLanguageOptions, field: 'love_language', heading: t('profile:viewProfile.questions.loveLanguage'), isText: false };
        case '9': return { field: 'languages_spoken', heading: t('profile:viewProfile.questions.languagesSpoken'), isLanguage: true };
        case '10': return { options: relationshipTypeOptions, field: 'type_of_relationship', heading: t('profile:viewProfile.questions.whoToPlanDateWith'), isText: false };
        case '11': return { options: zodiacSignOptions, field: 'zodiac_sign', heading: t('profile:viewProfile.questions.zodiacSign'), isText: false };
        case '12': return { options: childrenOptions, field: 'has_children', heading: t('profile:viewProfile.questions.hasChildren'), isText: false };
        case '13': return { options: religionOptions, field: 'religion', heading: t('profile:viewProfile.questions.religion'), isText: false };
        case '14': return { options: politicalViewsOptions, field: 'political_views', heading: t('profile:viewProfile.questions.politicalViews'), isText: false };
        case '15': return { options: occupationOptions, field: 'occupation', heading: t('profile:viewProfile.questions.occupation'), isText: false };
        case '16': return { options: genderPreferenceOptions, field: 'gender', heading: t('profile:viewProfile.questions.whoLookingToPlanDateWith'), isText: false, isPreference: true };
        case '17': return { options: ethnicityOptions, field: 'ethnicity', heading: t('profile:viewProfile.questions.ethnicity'), isText: false };
        case '19': return { options: relationshipStatusOptions, field: 'relationship_status', heading: t('profile:viewProfile.questions.relationshipStatus'), isText: false };
        case '20': return { options: bodyTypeOptions, field: 'body_type', heading: t('profile:viewProfile.questions.bodyType'), isText: false };
        case '21': return { field: 'height', heading: t('onboarding:options.heightQuestion'), isHeight: true };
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
              } else if (filterConfig.isHeight) {
                // Open height slider modal
                const currentHeightValue = profile?.height || user?.height;
                const heightValue = typeof currentHeightValue === 'number' ? currentHeightValue : 4.1;
                setCurrentHeight(heightValue);
                setHeightModalVisible(true);
              } else if (filterConfig.isText) {
                handleTextEditPress(
                  filterConfig.field,
                  filterConfig.heading,
                  profile?.[filterConfig.field] || user?.[filterConfig.field] || ''
                );
              } else if (filterConfig.options) {
                // Handle preferences field (gender)
                let initialValue = null;
                if (filterConfig.isPreference) {
                  initialValue = preferences?.[filterConfig.field] || null;
                } else {
                  initialValue = profile?.[filterConfig.field] || user?.[filterConfig.field] || null;
                }
                handleEditPress(
                  filterConfig.field,
                  filterConfig.heading,
                  filterConfig.options,
                  initialValue
                );
              }
            }}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          )}
        </Row>
        <Text family="PlusJakartaSans" style={styles.question}>
          {filterConfig?.isLanguage && filterConfig.field === 'languages_spoken' && Array.isArray(user?.languages_spoken) && user.languages_spoken.length > 0
            ? user.languages_spoken.join(', ')
            : filterConfig?.isLanguage && filterConfig.field === 'language' 
              ? getLanguageDisplay(user?.language)
            : filterConfig?.isHeight
              ? decimalToFeetInches(profile?.height ?? user?.height, t('profile:myProfile.na'))
              : item.answer || t('profile:myProfile.na')}
        </Text>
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

  // Handle profile image press - view in full screen or open picker
  const handleProfileImagePress = useCallback(() => {
    // If there's a profile image, open it in full view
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
        return;
      }
    }
    
    // If no image or URI extraction failed, open picker to select/change image
    handleEditProfileImage();
  }, [profileImageSource]);

  // Handle edit profile image (open picker)
  const handleEditProfileImage = useCallback(() => {
    const cancelLabel = t('profile:editProfile.cancel');
    const cameraLabel = t('profile:editProfile.camera');
    const photoLibraryLabel = t('profile:editProfile.photoLibrary');
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: [cancelLabel, cameraLabel, photoLibraryLabel],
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
        t('profile:editProfile.selectImage'),
        t('profile:editProfile.chooseOption'),
        [
          { text: cancelLabel, style: 'cancel' },
          { text: cameraLabel, onPress: openCamera },
          { text: photoLibraryLabel, onPress: openGallery },
        ]
      );
    }
  }, [t]);

  // Handle multiple images selection (store in state, upload on Update)
  const handleAddImages = async () => {
    try {
      const selectedImages = await ImagePicker.openPicker({
        multiple: true,
        mediaType: 'photo',
        compressImageQuality: 0.8,
      });
      
      if (selectedImages && selectedImages.length > 0) {
        // Convert to file format and add to pending images
        const newImages = selectedImages.map((img: any) => ({
          uri: img.path,
          type: img.mime || 'image/jpeg',
          name: img.filename || `image_${Date.now()}.jpg`,
          isNew: true,
        }));
        setPendingImages(prev => [...prev, ...newImages]);
      }
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        console.log('Error selecting images:', error);
      }
    }
  };

  // Handle multiple videos selection (store in state, upload on Update)
  const handleAddVideos = async () => {
    try {
      const selectedVideos = await ImagePicker.openPicker({
        multiple: true,
        mediaType: 'video',
      });
      
      if (selectedVideos && selectedVideos.length > 0) {
        // Convert to file format and add to pending videos
        const newVideos = selectedVideos.map((video: any) => ({
          uri: video.path,
          type: video.mime || 'video/mp4',
          name: video.filename || `video_${Date.now()}.mp4`,
          isNew: true,
        }));
        setPendingVideos(prev => [...prev, ...newVideos]);
      }
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        console.log('Error selecting videos:', error);
      }
    }
  };

  // Handle image delete
  const handleDeleteImage = (index: number) => {
    // Calculate which images are currently displayed (excluding deleted ones)
    const currentUserImages = (user?.images || []).filter((img: any) => !deletedImageIds.includes(img?.id?.toString()));
    const totalDisplayedImages = currentUserImages.length + pendingImages.length;
    
    if (index < currentUserImages.length) {
      // It's an existing image from the API
      const imageToDelete = currentUserImages[index];
      // If it has an ID, add to deleted list
      if (imageToDelete?.id) {
        setDeletedImageIds(prev => {
          // Avoid duplicates
          if (prev.includes(imageToDelete.id.toString())) {
            return prev;
          }
          return [...prev, imageToDelete.id.toString()];
        });
      }
    } else if (index < totalDisplayedImages) {
      // It's a pending image (newly selected but not yet uploaded)
      const pendingIndex = index - currentUserImages.length;
      setPendingImages(prev => prev.filter((_, i) => i !== pendingIndex));
    }
  };

  // Handle video delete
  const handleDeleteVideo = (index: number) => {
    // Use the mapping to find which video to delete
    if (index >= 0 && index < videoIndexMapping.length) {
      const mappingItem = videoIndexMapping[index];
      
      if (mappingItem.type === 'user' && mappingItem.video?.id) {
        // It's an existing video from the API - add to deleted list
        setDeletedVideoIds(prev => {
          const videoIdStr = mappingItem.video.id.toString();
          if (prev.includes(videoIdStr)) {
            return prev; // Already marked for deletion
          }
          return [...prev, videoIdStr];
        });
      } else if (mappingItem.type === 'pending') {
        // It's a pending video (newly selected but not yet uploaded) - remove directly
        setPendingVideos(prev => prev.filter((_, i) => i !== mappingItem.index));
      }
    }
  };

  // Handle image press to open in full view
  const handleImagePress = useCallback((index: number) => {
    // The image array is already normalized and contains all images (existing + pending)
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

  // Handle video play
  const handleVideoPlay = useCallback((index: number) => {
    // Calculate which videos are currently displayed (excluding deleted ones)
    const currentUserVideos = (user?.videos || []).filter((v: any) => !deletedVideoIds.includes(v?.id?.toString()));
    const totalDisplayedVideos = currentUserVideos.length + pendingVideos.length;
    
    let videoUri: string | null = null;
    
    if (index < currentUserVideos.length) {
      // It's an existing video from the API
      const videoObj = currentUserVideos[index];
      videoUri = videoObj?.path || videoObj?.url || null;
    } else if (index < totalDisplayedVideos) {
      // It's a pending video (newly selected but not yet uploaded)
      const pendingIndex = index - currentUserVideos.length;
      const pendingVideo = pendingVideos[pendingIndex];
      videoUri = pendingVideo?.uri || null;
    }
    
    if (videoUri) {
      setSelectedVideoUri(videoUri);
      setIsVideoModalVisible(true);
    }
  }, [user?.videos, pendingVideos, deletedVideoIds]);


  // Handle close image modal
  const handleCloseImageModal = useCallback(() => {
    setIsImageModalVisible(false);
    setSelectedImageUri(null);
  }, []);

  // Handle close video modal
  const handleCloseVideoModal = useCallback(() => {
    setIsVideoModalVisible(false);
    setSelectedVideoUri(null);
  }, []);


  // Handle filter modal for edit icons
  const handleEditPress = (field: string, heading: string, options: string[], initialValue?: any) => {
    setCurrentFilterField(field);
    setCurrentFilterHeading(heading);
    setCurrentFilterOptions(options);
    
    // For preferences field, get the value from preferences object
    if (field === 'gender') {
      setCurrentFilterInitialValue(preferences?.gender || initialValue || null);
    } else {
      setCurrentFilterInitialValue(initialValue || null);
    }
    setFilterModalVisible(true);
  };

  const handleFilterSelect = async (selected: string | string[] | null) => {
    if (currentFilterField && selected !== null) {
      try {
        if (currentFilterField === 'gender') {
          // Preferences field (gender) - needs to be wrapped in preferences object
          const preferencesPayload = {
            preferences: {
              gender: selected,
            },
          };
          await updateSingleField('preferences', preferencesPayload);
        } else {
          // Default: send value as-is (string or string[])
          const valueToSend: any = selected;
          await updateSingleField(currentFilterField, valueToSend);
        }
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
  
  // Handle height save from slider modal
  const handleHeightSave = async (height: number) => {
    try {
      await updateSingleField('height', height);
      setHeightModalVisible(false);
    } catch (error) {
      // Error is already handled in updateSingleField
    }
  };

  const mapAboutMatchToGender = (value: string | null | undefined): LookingForGender | null => {
    const normalized = String(value || '').trim().toLowerCase();
    if (!normalized) return null;
    if (normalized.includes('man') || normalized.includes('men')) return 'man';
    if (normalized.includes('woman') || normalized.includes('women')) return 'woman';
    if (normalized.includes('non') && normalized.includes('binary')) return 'nonbinary';
    return null;
  };

  const getLookingForDisplayValue = (value: LookingForGender | null): string => {
    if (value === 'man') return t('onboarding:gender.man');
    if (value === 'woman') return t('onboarding:gender.woman');
    if (value === 'nonbinary') return t('onboarding:gender.nonBinary');
    return t('profile:myProfile.na');
  };

  const openLookingForModal = () => {
    setSelectedLookingFor(mapAboutMatchToGender(user?.about_match));
    setLookingForModalVisible(true);
  };

  const handleLookingForSave = async () => {
    if (!selectedLookingFor) {
      setLookingForModalVisible(false);
      return;
    }
    try {
      await updateSingleField('about_match', getLookingForDisplayValue(selectedLookingFor));
      setLookingForModalVisible(false);
    } catch (error) {
      // Error already handled in updateSingleField
    }
  };

  // Handle audio delete - remove current audio so user can upload again
  const handleDeleteAudio = async () => {
    try {
      // Optimistically hide audio in UI
      setIsAudioDeleted(true);

      // Attempt to notify backend to remove audio (if supported)
      const mediaFormData = new FormData();
      mediaFormData.append('delete_audio', '1');

      await updateProfileMedia(mediaFormData).unwrap();

      // Reset audio player state locally
      await TrackPlayer.reset();
      trackIdRef.current = null;
      audioUrlRef.current = null;
      setIsAudioLoaded(false);
      setHasEnded(false);

      // Refetch profile to sync latest data
      await refetchProfile();
    } catch (error) {
      console.error('Failed to delete audio:', error);
      // If API call fails, revert local deletion flag so existing audio stays visible
      setIsAudioDeleted(false);
    }
  };

  return (
    <AppWrapper
      scroll
      contentContainerStyle={{ paddingTop: '2%', paddingHorizontal: 0 }}>

      <TouchableOpacity 
        onPress={handleProfileImagePress}
        onLongPress={handleEditProfileImage}
        style={{ alignSelf: 'center' }}>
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
              <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.label}>{t('profile:myProfile.username')}</Text>
              <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.value}>{display(user?.username)}</Text>
            </View>
          </View>
          <View>
            <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.label}>{t('profile:myProfile.emailAddress')}</Text>
            <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.value}>{display(user?.email)}</Text>
          </View>
        </Row>
        <View style={{ paddingHorizontal: '5%' }}>

          <InputField
            returnKeyType="next"
            label={t('profile:editProfile.fullName')}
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
            placeholder={t('profile:editProfile.enterPhone')}
          />

          <View style={styles.divder}></View>

          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              {t('profile:viewProfile.about')}
            </Text>
            <TouchableOpacity onPress={() => handleTextEditPress('about', t('profile:viewProfile.about'), user?.about || '')}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            {display(user?.about)}
          </Text>
          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              {t('profile:myProfile.location')}
            </Text>
            <TouchableOpacity onPress={handleLocationEditPress}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            {Array.isArray(user?.locations) && user.locations.length
              ? (() => {
                  const primary = user.locations.find((l: any) => l?.type === 'primary') || user.locations[0];
                  const parts = [primary?.address, primary?.city, primary?.country].filter(Boolean);
                  return parts.length > 0 ? parts.join(', ') : (user?.country_code || t('profile:myProfile.na'));
                })()
              : t('profile:myProfile.na')}
          </Text>
          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              {t('profile:viewProfile.hobbiesHeading')}
            </Text>
            <TouchableOpacity onPress={() => handleEditPress(
              'hobbies',
              t('profile:editProfile.hobbiesAndInterests'),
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
              <Text family="PlusJakartaSans" style={styles.question}>{t('profile:myProfile.na')}</Text>
            )}
          </View>

          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              {t('profile:myProfile.whatAreYouLookingFor')}
            </Text>
            <TouchableOpacity onPress={openLookingForModal}>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            {display(user?.about_match)}
          </Text>

          <Header heading={t('profile:myProfile.lifestyleHabits')} headingSize={22} />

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
              title={t('profile:viewProfile.imagesTitle')}
              source={image}
              samllIcon={images.icons.pen}
              showDeleteIcon
              onDelete={handleDeleteImage}
              onEdit={handleAddImages}
              onImagePress={handleImagePress}
            />
            <View style={styles.divder}></View>
          </>
        ) : (
          <>
            <View style={styles.sectionContainer}>
              <Text family="PlusJakartaSans" style={styles.sectionHeader}>
                {t('profile:viewProfile.imagesTitle')}
              </Text>
              <TouchableOpacity 
                onPress={handleAddImages}
                style={styles.addMediaButton}
                activeOpacity={0.7}>
                <Image source={images.icons.plus} style={styles.addIcon} />
                <Text family="PlusJakartaSans" style={styles.addMediaText}>
                  {t('profile:editProfile.addImages')}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.divder}></View>
          </>
        )}

        {videoThumbnails.length > 0 ? (
          <VideoGallery
            samllIcon={images.icons.pen}
            title={t('profile:viewProfile.videosTitle')}
            source={videoThumbnails}
            onPlayPress={handleVideoPlay}
            showDelete
            onDelete={handleDeleteVideo}
            onEdit={handleAddVideos}
          />
        ) : (
          <>
            <View style={styles.sectionContainer}>
              <Text family="PlusJakartaSans" style={styles.sectionHeader}>
                {t('profile:viewProfile.videosTitle')}
              </Text>
              <TouchableOpacity 
                onPress={handleAddVideos}
                style={styles.addMediaButton}
                activeOpacity={0.7}>
                <Image source={images.icons.plus} style={styles.addIcon} />
                <Text family="PlusJakartaSans" style={styles.addMediaText}>
                  {t('profile:editProfile.addVideos')}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        <View style={styles.divder}></View>
        <Row style={{ paddingHorizontal: '5%' }}>
          <Text family="PlusJakartaSans" size={14} style={styles.title1}>
            {t('profile:viewProfile.audioTitle')}
          </Text>
         
          <TouchableOpacity onPress={() => {
            navigate('VoiceRecorder', { returnTo: 'EditProfile' });
          }}>
            <Image source={images.icons.pen} style={styles.flagIcon} />
          </TouchableOpacity>
          {user?.audio?.path && !isAudioDeleted && (
            <TouchableOpacity onPress={handleDeleteAudio}>
              <Image source={images.icons.redbin} style={styles.flagIcon} />
            </TouchableOpacity>
          )}
        </Row>
        {user?.audio?.path && !isAudioDeleted ? (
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
              {t('profile:myProfile.noAudioUploaded')}
            </Text>
          </View>
        )}

        <Button
          text={isUpdating ? t('profile:editProfile.updating') : t('profile:editProfile.update')}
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
        heading={t('profile:editProfile.successful')}
        subheading={t('profile:editProfile.profileUpdatedSuccess')}
        status="correct"
      />
      
      <DialogBox
        visible={isErrorDialogVisible}
        onClose={() => setErrorDialogVisible(false)}
        heading={t('profile:editProfile.error')}
        subheading={errorMessage}
        status="warning"
        button={[
          {
            text: t('profile:editProfile.ok'),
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
        multiline={currentTextField === 'height' ? false : true}
        placeholder={currentTextField === 'height' ? t('profile:editProfile.enterHeightPlaceholder') : t('profile:editProfile.enterTextPlaceholder')}
      />
      
      <LocationInputModal
        visible={locationModalVisible}
        onClose={() => setLocationModalVisible(false)}
        heading={t('profile:editProfile.editLocation')}
        initialValues={locationInitialValues}
        onSave={handleLocationSave}
      />
      
      <LanguageSelectionModal
        visible={languageModalVisible}
        onClose={() => setLanguageModalVisible(false)}
        heading={t('profile:editProfile.selectLanguages')}
        initialValue={
          currentLanguageField === 'languages_spoken'
            ? (Array.isArray(user?.languages_spoken) && user.languages_spoken.length > 0 ? user.languages_spoken : [])
            : parseLanguages(user?.language)
        }
        onSave={handleLanguageSave}
      />
      
      <HeightSliderModal
        visible={heightModalVisible}
        onClose={() => setHeightModalVisible(false)}
        heading={t('onboarding:options.heightQuestion')}
        initialValue={currentHeight}
        onSave={handleHeightSave}
      />

      <Modal
        visible={lookingForModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent>
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: widthPixel(16),
        }}>
          <View style={{
            width: '100%',
            backgroundColor: '#FFFFFF',
            borderRadius: widthPixel(16),
            paddingVertical: heightPixel(16),
            paddingHorizontal: widthPixel(12),
            borderWidth: 1,
            borderColor: '#1B9EF6',
          }}>
            <Text
              family="PlusJakartaSans"
              size={18}
              weight="semibold"
              style={{ textAlign: 'center', marginBottom: heightPixel(6) }}>
              {t('profile:myProfile.whatAreYouLookingFor')}
            </Text>
            <GenderCard
              selectedGender={selectedLookingFor}
              onSelect={(gender) => setSelectedLookingFor(gender)}
              showCheckboxWhenSelected
              useCheckboxOnly
            />
            <Row justify="space-between" style={{ paddingHorizontal: widthPixel(8) }}>
              <Button
                text={t('profile:editProfile.cancel')}
                onPress={() => setLookingForModalVisible(false)}
                style={{ width: '48%', height: heightPixel(48), backgroundColor: '#D9D9D9' }}
              />
              <Button
                text={t('profile:editProfile.update')}
                onPress={handleLookingForSave}
                style={{ width: '48%', height: heightPixel(48) }}
                disabled={!selectedLookingFor}
              />
            </Row>
          </View>
        </View>
      </Modal>
      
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
              {t('profile:editProfile.updatingField', { field: updatingFieldName })}
            </Text>
          </View>
        </View>
      </Modal>
      
      {/* Image Viewer Modal */}
      <ImageViewerModal
        visible={isImageModalVisible}
        imageUri={selectedImageUri}
        onClose={handleCloseImageModal}
      />
      
      {/* Video Player Modal */}
      <VideoPlayerModal
        visible={isVideoModalVisible}
        videoUri={selectedVideoUri}
        onClose={handleCloseVideoModal}
      />
    </AppWrapper>
  );
};

export default EditProfile;
