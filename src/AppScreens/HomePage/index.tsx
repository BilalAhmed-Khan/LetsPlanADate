import {Image, TouchableOpacity, View} from 'react-native';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {images} from '../../Assets/Images';
import {styles} from './styles';
import Row from '../../Components/Row';
import ColorButtons from '../../Components/ColorButtons';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import {DialogBox} from '../../Components/Popups/DialogBox';
import React, {useState} from 'react';
import {BlurView} from '@react-native-community/blur';

const Homepage = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const handleDialog = () => {
    setDialogVisible(true);
  };
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '15%'}}>
      <Row>
        <TouchableOpacity>
          <Image source={images.icons.back} style={styles.flagIcon} />
        </TouchableOpacity>

        <Text
          family="JosefinSans"
          size={20}
          weight="semibold"
          style={styles.header}>
          Interact with your Happiness
        </Text>
      </Row>
      <TouchableOpacity>
        <View style={styles.iconconatiner}>
          <BlurView blurType="light" blurAmount={5} style={{flex: 1}}>
            <Image source={images.icons.person} style={styles.person} />
          </BlurView>
        </View>
      </TouchableOpacity>
      <View style={styles.commentcontainer}>
        <BlurView blurType="light" blurAmount={7} style={{flex: 1}}>
          <Text
            family="PlusJakartaSans"
            size={12}
            weight="regular"
            style={styles.comment}>
            California (16.8 km away)
          </Text>
        </BlurView>
      </View>
      <Text
        size={22}
        family="PlusJakartaSans"
        weight="semibold"
        style={styles.name}>
        Alfonso Gouse, 23
      </Text>
      <Image source={images.icons.verified} style={styles.verified} />
      <View style={styles.Whiteconatiner}>
        <Image source={images.icons.dummy} style={styles.image} />
        <Row>
          <ColorButtons
            icon={{width: widthPixel(20), height: heightPixel(28)}}
            source={images.icons.red}
            container={{
              backgroundColor: 'white',
              borderWidth: 1,
              borderColor: 'red',
              marginLeft: vh * 5,
              marginBottom: vh * 4,
            }}
            onPress={handleDialog}
          />
          <ColorButtons
            source={images.icons.star}
            container={{
              backgroundColor: '#413EC1',
              marginLeft: vh * 5,
              marginBottom: vh * 4,
            }}
            icon={{
              width: widthPixel(25),
              height: heightPixel(28),
              alignSelf: 'center',
            }}
          />
          <ColorButtons
            source={images.icons.correct}
            container={{
              backgroundColor: '#3FD027',
              marginLeft: vh * 5,
              marginBottom: vh * 4,
            }}
            icon={{width: widthPixel(25), height: heightPixel(28)}}
            onPress={handleDialog}
          />
        </Row>
      </View>
      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Buy subscription"
        subheading="to use this feature you need to upgrade your membership to one of our paid plans."
        status="warning"
        button={[
          {
            text: 'Upgrade',
            onPress: () => console.log('Cancel pressed'),
          },
          {
            text: 'Cancel',
            onPress: () => console.log('Cancel pressed'),
          },
        ]}
      />
    </AppWrapper>
  );
};
export default Homepage;
