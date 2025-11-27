import React, { useMemo, useState } from 'react';
import {
  Image,
  TouchableOpacity,
  View,
  FlatList,
  StyleSheet,
  ViewStyle,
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
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import PhoneNumberTextInput from '../../Components/Phone';
import Dropdown from '../../Components/DropDown';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { goBack, navigate } from '../../Utils/navigation';
import { useRoute } from '@react-navigation/native';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import SafeImage from '../../Components/SafeImage';

const EditProfile = () => {
  const route = useRoute<any>();
  const user = route?.params?.user;
  const profile = user?.profile ?? {};
  const preferences = user?.preferences ?? {};
  const display = (v: any) => (v === null || v === undefined || v === '' ? 'N/A' : Array.isArray(v) ? (v.length ? v.join(', ') : 'N/A') : String(v));
  const [isDialogVisible, setDialogVisible] = useState(false);
  const initialFullName = (user?.full_name && String(user.full_name).trim() !== '')
    ? String(user.full_name)
    : (user?.username || '');
  const [fullName, setFullName] = useState<string>(initialFullName);
  const [phoneNumber, setPhoneNumber] = useState<string>(user?.phone || '');
  const [countryCode, setCountryCode] = useState<string>('US');

  // Helper to safely normalize image sources
  const normalizeImageSource = (img: any) => {
    if (!img) return images.icons.man2;
    if (typeof img === 'string' && img.trim() !== '') {
      return { uri: img.trim() };
    }
    if (typeof img === 'object') {
      const path = img?.path || img?.url || img?.thumbnail;
      if (path && typeof path === 'string' && path.trim() !== '') {
        return { uri: path.trim() };
      }
    }
    return images.icons.man2;
  };

  const image = (user?.images && user.images.length > 0)
    ? user.images.map((img: any) => normalizeImageSource(img))
    : [images.icons.man2, images.icons.man2, images.icons.man2];

  // Extract video thumbnails and paths
  const videoThumbnails = (user?.videos && user.videos.length > 0)
    ? user.videos.map((v: any) => normalizeImageSource(v))
    : [images.icons.man2, images.icons.man2, images.icons.man2];

  type DropdownItem = {
    id: string | number;
    title: string;
    style: ViewStyle;
  };

  const [selectedLanguage, setLanguage] = useState<DropdownItem | null>(user?.language ? { id: user.language, title: user.language, style: {} } : null);

  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();

  // Track changed fields with their respective keys
  const [changedFields, setChangedFields] = useState<any>({});

  const Language: DropdownItem[] = [
    { id: 1, title: 'English', style: {} },
    { id: 2, title: 'French', style: {} },
    { id: 3, title: 'Arabic', style: {} },
    { id: 4, title: 'Turkish', style: {} },
  ];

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

  // Handle language change
  const handleLanguageChange = (item: DropdownItem) => {
    setLanguage(item);
    if (item.title !== user?.language) {
      setChangedFields((prev: any) => ({ ...prev, language: item.title }));
    } else {
      setChangedFields((prev: any) => {
        const { language, ...rest } = prev;
        return rest;
      });
    }
  };

  const handleprofile = async () => {
    try {
      // Only make API call if there are changes
      if (Object.keys(changedFields).length === 0) {
        setDialogVisible(true);
        return;
      }

      const response = await updateProfile(changedFields).unwrap();
      console.log('Profile updated successfully:', response);
      setDialogVisible(true);
    } catch (error) {
      console.error('Failed to update profile:', error);
      // You can show an error dialog here if needed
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

  const renderQuestionItem = ({ item }: { item: any }) => (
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
      </Row>
      {item.answer ? (
        <Text family="PlusJakartaSans" style={styles.question}>
          {item.answer}
        </Text>
      ) : null}
    </View>
  );

  // Determine dynamic profile image with safe fallbacks
  const profileImageSource = useMemo(() => {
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
        if (normalized && normalized !== images.icons.man2) {
          return normalized;
        }
      }
    } catch (e) {
      // keep default icon on any error
    }
    return images.icons.man;
  }, [user?.image, user?.images]);

  return (
    <AppWrapper
      scroll
      contentContainerStyle={{ paddingTop: '2%', paddingHorizontal: 0 }}>

      <SafeImage source={profileImageSource} style={styles.image} />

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
          <Dropdown
            label="Select Language"
            required
            items={Language}
            selectedItem={selectedLanguage}
            onItemSelect={handleLanguageChange}
            placeholder={display(user?.language)}
            style={{ marginRight: vh * 3, width: widthPixel(340), height: heightPixel(60) }}
          />

          <View style={styles.divder}></View>

          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              About
            </Text>
            <TouchableOpacity>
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
            <TouchableOpacity>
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
            <TouchableOpacity>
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
            <TouchableOpacity>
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
        <ImageGallery
          title="Images"
          source={image}
          samllIcon={images.icons.pen}
          showDeleteIcon
        />
        <View style={styles.divder}></View>

        <VideoGallery
          samllIcon={images.icons.pen}
          title="Videos"
          source={videoThumbnails}
          onPlayPress={index => console.log('Play video at index:', index)}
          showDelete
        />
        <Row style={{ paddingHorizontal: '5%' }}>
          <Text family="PlusJakartaSans" size={14} style={styles.title1}>
            Audio
          </Text>
          <TouchableOpacity>
            <Image source={images.icons.pen} style={styles.flagIcon} />
          </TouchableOpacity>
        </Row>
        <Row style={{ paddingHorizontal: '5%' }}>
          <View style={styles.buttoncontainer2}>
            <View style={styles.audioWrapper}>
              <TouchableOpacity>
                <View style={styles.circle}>
                  <Image source={images.icons.play} style={styles.play} />
                </View>
              </TouchableOpacity>
              <Image source={images.icons.sound} style={styles.sound} />
            </View>
            <View style={styles.timestampRow}>
              <Text size={12} family="JosefinSans" weight="semibold">
                00:09
              </Text>
              <Text size={12} family="JosefinSans" weight="semibold">
                00:30
              </Text>
            </View>
          </View>
        </Row>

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
          goBack();
        }}
        heading="Successful"
        subheading="Profile has been updated successfully!"
        status="correct"
      />
    </AppWrapper>
  );
};

export default EditProfile;
