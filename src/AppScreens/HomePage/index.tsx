import {BlurView} from '@react-native-community/blur';
import React, {useState} from 'react';
import {Image, ImageBackground, TouchableOpacity, View} from 'react-native';
import {images} from '../../Assets/Images';
import ColorButtons from '../../Components/ColorButtons';
import {DialogBox} from '../../Components/Popups/DialogBox';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {goBack, navigate} from '../../Utils/navigation';
import {styles} from './styles';
import HomeCard from '../../Components/HomeCard';

const Homepage = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '2%'}}>
      <Row style={styles.secondaryHeader}>
        <TouchableOpacity
          style={styles.backstyle}
          onPress={() => {
            goBack();
          }}>
          <Image source={images.icons.backbutton} style={styles.backbutton} />
        </TouchableOpacity>

        <Text
          family="JosefinSans"
          size={20}
          weight="semibold"
          style={styles.header}>
          Interact With Your Happiness
        </Text>
      </Row>
      <HomeCard source={images.icons.dummy}></HomeCard>
    </AppWrapper>
  );
};
export default Homepage;
