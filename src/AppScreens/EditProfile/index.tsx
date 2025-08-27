import React, { useState } from 'react';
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

const EditProfile = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const image = [images.icons.man2, images.icons.man2, images.icons.man2];
  const videoThumbnails = [
    images.icons.man2,
    images.icons.man2,
    images.icons.man2,
  ];

  type DropdownItem = {
    id: string | number;
    title: string;
    style: ViewStyle;
  };

  const [selectedLanguage, setLanguage] = useState<DropdownItem | null>(null);

  const Language: DropdownItem[] = [
    { id: 1, title: 'English', style: {} },
    { id: 2, title: 'French', style: {} },
    { id: 3, title: 'Arabic', style: {} },
    { id: 4, title: 'Turkish', style: {} },
  ];

  const handleprofile = () => {
    setDialogVisible(true);
  };

  const profileQuestions = [
    { id: '1', title: 'Do you drink?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '2', title: 'Do you smoke cigarettes?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '3', title: 'Do you smoke weed?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '4', title: 'Do you exercise?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '5', title: 'Do you have any pets?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '6', title: 'What makes you, you?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '7', title: 'What\'s your communication style?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '8', title: 'What\'s your highest education level?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '9', title: 'What languages do you speak?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '10', title: 'Who do you want to plan a date with?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '11', title: "What's your zodiac sign?", answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '12', title: 'Do you have children?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '13', title: "What's your religion?", answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '14', title: 'What are your political views?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '15', title: "What's your occupation?", answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '16', title: 'Who I am looking to plan a date with?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '17', title: "What's your ethnicity?", answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '18', title: 'What languages do you prefer?', answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '19', title: "What's your relationship status?", answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '20', title: "What's your body type?", answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
    { id: '21', title: "What's your height?", answer: 'Lorem ipsum dolor sit abet, convector adipescent alit.' },
  ];

  const renderQuestionItem = ({ item }: { item: any }) => (
    <View>
      <Row style={{ alignItems: 'center' }}>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          {item.title}
        </Text>
        <TouchableOpacity>
          <Image source={item.image} style={styles.flagIcon} />
        </TouchableOpacity>
      </Row>
      {item.answer ? (
        <Text family="PlusJakartaSans" style={styles.question}>
          {item.answer}
        </Text>
      ) : null}
    </View>
  );

  return (
    <AppWrapper
      scroll
      contentContainerStyle={{ paddingTop: '2%', paddingHorizontal: 0 }}>

      <Image source={images.icons.man} style={styles.image} />

      <View style={styles.container}>

        <Row justify='space-between' style={{ paddingHorizontal: '5%' }}>
          <View style={{ marginLeft: widthPixel(10) }}>
            <View>
              <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.label}>Username:</Text>
              <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.value}>Elbert</Text>
            </View>
          </View>
          <View>
            <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.label}>Email Address:</Text>
            <Text size={14} family="PlusJakartaSans" weight="semibold" style={styles.value}>elbert@gmail.com</Text>
          </View>
        </Row>
        <View style={{ paddingHorizontal: '5%' }}>

          <InputField
            returnKeyType="next"
            name="fullname"
            label="Full Name"
            placeholder="Elbert Crista"
            placeholderTextColor={colors.darkBlue}
            required
          />
          <PhoneNumberTextInput
            onChangeText={(text) => console.log('Phone text:', text)}
            onChangeCountry={(country) => console.log('Country:', country)}
            onBlur={() => console.log('Phone blur')}
            placeholder='1234343434'
          />
          <Dropdown
            label="Select Language"
            required
            items={Language}
            selectedItem={selectedLanguage}
            onItemSelect={(item: DropdownItem) => setLanguage(item)}
            placeholder="English"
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
            Just moved back to Jakarta after living at Hongkong. For 13+ years,
            camas kau dek bek bek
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
            Lorem ipsum dolor sit abet, convector adipescent alit.
          </Text>
          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              Explore your hobbies and interests
            </Text>
            <TouchableOpacity>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            Lorem ipsum dolor sit abet, convector adipescent alit.
          </Text>

          <Row>
            <Text family="PlusJakartaSans" style={styles.sectionHeader}>
              What are you looking for?
            </Text>
            <TouchableOpacity>
              <Image source={images.icons.pen} style={styles.flagIcon} />
            </TouchableOpacity>
          </Row>
          <Text family="PlusJakartaSans" style={styles.question}>
            Lorem ipsum dolor sit abet, convector adipescent alit.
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
          text="Update"
          style={{
            width: '95%',
            height: heightPixel(56),
          }}
          onPress={() => {
            handleprofile();
          }}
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
