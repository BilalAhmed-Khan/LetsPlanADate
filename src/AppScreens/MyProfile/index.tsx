import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {images} from '../../Assets/Images';
import {styles} from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import ImageGallery from '../../Components/ImageGallery';
import VideoGallery from '../../Components/VideoGallery';
import Button from '../../Components/Button';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import {navigate} from '../../Utils/navigation';

const MyProfile = () => {
  const image = [images.icons.man2, images.icons.man2, images.icons.man2];
  const videoThumbnails = [
    images.icons.man2,
    images.icons.man2,
    images.icons.man2,
  ];
  return (
    <AppWrapper
      scroll
      contentContainerStyle={{paddingTop: '10%', paddingHorizontal: '5%'}}>
      <View>
        <Header heading="My Profile" weight="semibold" headingSize={20} />
      </View>

      <Image source={images.icons.man} style={styles.image} />

      <Text
        size={14}
        family="JosefinSans"
        weight="semibold"
        style={styles.text}>
        Profile is on Boost
      </Text>
      <View style={styles.container}>
        <Row style={{width: '100%'}} justify="space-evenly">
          <View style={{width: '50%'}}>
            <Text
              size={15}
              family="PlusJakartaSans"
              weight="semibold"
              style={styles.label}>
              Username:
            </Text>
            <Text style={styles.value}>Elbert James</Text>
          </View>
          <View style={{width: '50%'}}>
            <Text
              size={15}
              family="PlusJakartaSans"
              weight="semibold"
              style={styles.label}>
              Coins:
            </Text>
            <Text style={styles.value}>50 🪙</Text>
          </View>
        </Row>
        <Row style={{width: '100%'}} justify="space-evenly">
          <View style={{width: '50%'}}>
            <Text
              size={15}
              family="PlusJakartaSans"
              weight="semibold"
              style={styles.label}>
              Phone #:
            </Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image source={images.icons.usa} style={styles.flagIcon} />
              <Text size={13} family="PlusJakartaSans" style={styles.value}>
                0-00000-00
              </Text>
            </View>
          </View>
          <View style={{width: '60%'}}>
            <Text
              family="PlusJakartaSans"
              weight="semibold"
              style={styles.label}>
              Email Address:
            </Text>
            <Text
              size={13}
              family="PlusJakartaSans"
              style={styles.value}
              lines={1}>
              elbert@gmail.com
            </Text>
          </View>
        </Row>
        <View>
          <Text
            size={15}
            family="PlusJakartaSans"
            weight="semibold"
            style={styles.label}>
            Language:
          </Text>
          <Text style={styles.value}>English</Text>
        </View>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy Coins</Text>
        </TouchableOpacity>
        <View style={styles.divder}></View>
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
          Explore Your Hobbies and Interests
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>

        <Header heading="Lets talk about lifestyle habits" headingSize={22} />

        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          Do you drink?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          Do you smoke cigarettes?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          Do you smoke weed?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          Do you have any pets?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What other habits you avoid?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>

        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s your communication style?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s your love language?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s your zodiac sign?
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          Do you have children?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s your religion?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s your political views?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s your occupation?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s the languages they speak?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <Text family="PlusJakartaSans" style={styles.sectionHeader}>
          What’s your relationship status?
        </Text>
        <Text family="PlusJakartaSans" style={styles.question}>
          Lorem ipsum dolor sit abet, convector adipescent alit.
        </Text>
        <View style={styles.divder}></View>
        <ImageGallery title="Images" source={image} showDeleteIcon={false} />
        <View style={styles.divder}></View>

        <VideoGallery
          title="Videos"
          source={videoThumbnails}
          onPlayPress={index => console.log('Play video at index:', index)}
        />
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
        <Row>
          <Button
            text="Edit Profile"
            style={{
              width: widthPixel(164),
              height: heightPixel(49),
              marginRight: 12,
            }}
            rightIcon={false}
            onPress={() => {
              navigate('AuthNavigator', {screen: 'EditProfile'});
            }}
          />
          <Button
            text="Change Password"
            style={{width: widthPixel(164), height: heightPixel(49)}}
            rightIcon={false}
            onPress={() => {
              navigate('AuthNavigator', {screen: 'ChangePassword'});
            }}
            secondary
          />
        </Row>
      </View>
    </AppWrapper>
  );
};

export default MyProfile;
