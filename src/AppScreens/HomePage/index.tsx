import React from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { images } from '../../Assets/Images';
import HomeCard from '../../Components/HomeCard';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { goBack } from '../../Utils/navigation';
import { styles } from './styles';

const Homepage = () => {
  return (
    <AppWrapper scroll>
      <Row align='center' style={styles.secondaryHeader}>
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
