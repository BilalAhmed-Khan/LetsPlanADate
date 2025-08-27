import React from 'react';
import { Image, TouchableOpacity, View, FlatList } from 'react-native';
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

const MyProfile = () => {
  const image = [images.icons.man2, images.icons.man2, images.icons.man2];
  const videoThumbnails = [
    images.icons.man2,
    images.icons.man2,
    images.icons.man2,
  ];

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
    <View >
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
      <Text
        size={14}
        family="JosefinSans"
        weight="semibold"
        style={styles.text}>
        Profile is on Boost
      </Text>

      <View style={styles.container}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: '5%' }}>
          <View>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>
              Username:
            </Text>
            <Text style={styles.value}>Elbert James</Text>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>Phone #:</Text>
            <Row align='center' style={{ marginVertical: 0 }}>
              <Image source={images.icons.usa} style={styles.flagIcon} />
              <Text style={styles.value}>0-00000-00</Text>
            </Row>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>Language:</Text>
            <Text style={styles.value}>English</Text>
            <TouchableOpacity style={styles.buyButton} onPress={() => navigate("CoinStoreStack")}>
              <Text style={styles.buyButtonText}>Buy Coins</Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>
              Coins:
            </Text>
            <Row style={{ marginVertical: 0 }}>
              <Text style={styles.value} >50</Text>
              <Image source={images.icons.coins} style={styles.coinIcon} />
            </Row>
            <Text size={15} family="PlusJakartaSans" weight="semibold" style={styles.label}>Email Address:</Text>
            <Text style={styles.value}>elbert@gmail.com</Text>
          </View>
        </View>
        <View style={styles.divder}></View>
        <View style={{ paddingHorizontal: '5%' }}>
          <Text family="PlusJakartaSans" style={styles.sectionHeader}>
            About
          </Text>
          <Text family="PlusJakartaSans" style={styles.question}>
            Just moved back to Jakarta after living at Hongkong. For 13+ years,
            camas kau dek bek bek
          </Text>

          <Text family="PlusJakartaSans" style={styles.sectionHeader}>
            Location
          </Text>
          <Text family="PlusJakartaSans" style={styles.question}>
            Lorem ipsum dolor sit abet, convector adipescent alit.
          </Text>

          <Text family="PlusJakartaSans" style={styles.sectionHeader}>
            Explore your hobbies and interests
          </Text>
          <Text family="PlusJakartaSans" style={styles.question}>
            Lorem ipsum dolor sit abet, convector adipescent alit.
          </Text>

          <Text family="PlusJakartaSans" style={styles.sectionHeader}>
            What are you looking for?
          </Text>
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


          <View style={styles.divder} />
        </View>
        <ImageGallery title="Images" source={image} showDeleteIcon={false} />
        <View style={styles.divder}></View>

        <VideoGallery
          title="Videos"
          source={videoThumbnails}
          onPlayPress={index => console.log('Play video at index:', index)}
        />
        <View style={{ paddingHorizontal: '5%' }}>
          <Text size={14} family="PlusJakartaSans" style={styles.label2}>
            Audio
          </Text>
          <Row>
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

          <Row style={{ width: "100%" }} justify='space-between'>
            <Button
              text="Edit Profile"
              style={{
                width: '48%',
                height: heightPixel(49),
              }}
              rightIcon={false}
              onPress={() => {
                navigate('AuthNavigator', { screen: 'EditProfile' });
              }}
            />
            <Button
              text="Change Password"
              style={{ width: '48%', height: heightPixel(49) }}
              rightIcon={false}
              onPress={() => {
                navigate('AuthNavigator', { screen: 'ChangePassword' });
              }}
              secondary
            />
          </Row>
        </View>
      </View>
    </AppWrapper>
  );
};

export default MyProfile;
