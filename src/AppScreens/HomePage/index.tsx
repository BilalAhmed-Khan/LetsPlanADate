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

const Homepage = () => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const handleDialog = () => {
    setDialogVisible(true);
  };
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '2%'}}>
      <Row>
        <TouchableOpacity
          onPress={() => {
            goBack();
          }}>
          <Image source={images.icons.back} style={styles.flagIcon} />
        </TouchableOpacity>

        <Text
          family="JosefinSans"
          size={20}
          weight="semibold"
          style={styles.header}>
          Interact With Your Happiness
        </Text>
      </Row>

      <Text
        size={22}
        family="PlusJakartaSans"
        weight="semibold"
        style={styles.name}>
        Alfonso Gouse, 23
      </Text>
      <Image source={images.icons.verified} style={styles.verified} />
      <View style={styles.Whiteconatiner}>
        <Row
          justify="space-between"
          style={{
            position: 'absolute',
            top: 40,
            left: 0,
            right: 0,
            zIndex: 99,
            paddingHorizontal: widthPixel(20),
          }}>
          <View style={styles.commentcontainer}>
            <BlurView
              blurType="light"
              blurAmount={7}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
              }}
            />
            <Text
              family="PlusJakartaSans"
              size={12}
              weight="regular"
              style={styles.comment}>
              California (16.8 km away)
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              // console.log('heeeeki');

              navigate('ViewProfileStack');
            }}>
            <View style={styles.iconconatiner}>
              {/* <BlurView
            blurType="light"
            blurAmount={5}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              right: 0,
            }}
          /> */}
              <Image source={images.icons.person} style={styles.person} />
            </View>
          </TouchableOpacity>
        </Row>
        <Image source={images.icons.dummy} style={styles.image} />
        {/* <Row> */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            gap: widthPixel(20),
          }}>
          <ColorButtons
            icon={{width: widthPixel(20), height: heightPixel(28)}}
            source={images.icons.red}
            container={{
              backgroundColor: 'white',
              borderWidth: 1,
              borderColor: 'red',
            }}
            onPress={handleDialog}
          />
          <ColorButtons
            source={images.icons.star}
            icon={{
              width: widthPixel(25),
              height: heightPixel(28),
              alignSelf: 'center',
            }}
            container={{
              backgroundColor: '#413EC1',
              // marginLeft: widthPixel(10),
              // marginBottom: heightPixel(10),
            }}
          />
          <ColorButtons
            source={images.icons.correct}
            container={{
              backgroundColor: '#3FD027',
              // marginLeft: widthPixel(10),
              // marginBottom: heightPixel(10),
            }}
            icon={{width: widthPixel(25), height: heightPixel(28)}}
            onPress={handleDialog}
          />
        </View>
        {/* </Row> */}
      </View>
      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Buy subscription"
        subheading="To use this feature you need to upgrade your membership to one of our paid plans."
        status="warning"
        button={[
          {
            text: 'Upgrade',
            onPress: () => {
              setDialogVisible(false);
              navigate('DrawerNavigation', {screen: 'SubscriptionStack'});
            },
          },
          {
            text: 'Cancel',
            onPress: () => {
              setDialogVisible(false);
            },
          },
        ]}
      />
    </AppWrapper>
  );
};
export default Homepage;
