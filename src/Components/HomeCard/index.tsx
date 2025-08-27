import {
  Image,
  ImageBackground,
  StyleSheet,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import ColorButton from '../ColorButtons';
import { images } from '../../Assets/Images';
import Row from '../Row';
import Text from '../Text';
import { DialogBox } from '../Popups/DialogBox';
import { navigate } from '../../Utils/navigation';
import { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from '@react-native-community/blur';

const HomeCard = ({ source }) => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const handleDialog = () => {
    setDialogVisible(true);
  };
  return (
    <View
      style={{
        height: heightPixel(492),
        width: '100%',
        backgroundColor: colors.secondary,
        borderRadius: heightPixel(20),
        paddingHorizontal: widthPixel(8),
        paddingTop: heightPixel(10),
      }}>
      <View style={{ height: heightPixel(381) }}>
        <ImageBackground
          source={source}
          style={{
            width: '100%',
            height: '100%',
          }}
          imageStyle={{
            borderRadius: heightPixel(20),
          }}>
          <LinearGradient
            colors={['rgba(255,255,255,0.1)', 'rgba(0,0,0,0.75)']}
            style={{
              flex: 1,
              borderRadius: heightPixel(20),
              justifyContent: 'space-between',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: heightPixel(15),
                paddingVertical: heightPixel(25),
              }}>
              <View
                style={{
                  borderColor: 'white',
                  borderWidth: 1,
                  borderRadius: widthPixel(30),
                  padding: heightPixel(10),
                  position: "relative",
                  overflow: "hidden"
                }}>
                {/* <BlurView style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }} blurType='light' /> */}
                <Text
                  family="PlusJakartaSans"
                  weight="regular"
                  size={12}
                  style={{
                    color: colors.secondary,
                  }}>
                  California (16.8 km away)
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  navigate('ViewProfileStack');
                }}
                style={{
                  width: widthPixel(40),
                  height: heightPixel(40),
                  borderRadius: widthPixel(40 / 2),
                  borderColor: 'white',
                  borderWidth: 1,
                  padding: heightPixel(5),
                  overflow: "hidden"
                }}>
                {/* <BlurView style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }} blurType='light' /> */}
                <Image
                  source={images.icons.person}
                  style={{
                    height: heightPixel(24),
                    width: widthPixel(24),
                    resizeMode: 'contain',
                    alignSelf: 'center',
                  }}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                paddingVertical: heightPixel(20),
              }}>
              <Text
                family="PlusJakartaSans"
                size={22}
                weight="semibold"
                style={{ color: colors.secondary, paddingRight: widthPixel(5) }}>
                Alfonso Gouse, 23
              </Text>
              <Image
                source={images.icons.verified}
                style={{
                  width: widthPixel(24),
                  height: heightPixel(22),
                  marginTop: heightPixel(7),
                }}
              />
            </View>
          </LinearGradient>
        </ImageBackground>
      </View>
      <View
        style={{
          flexDirection: 'row',
          // height: '1%',
          flex: 1,
          width: '100%',
          justifyContent: 'space-evenly',
          alignItems: 'center',
        }}>
        <ColorButton
          source={images.icons.red}
          container={{
            backgroundColor: 'white',
            borderWidth: 1,
            borderColor: 'red',
          }}
          onPress={handleDialog}
        />
        <ColorButton
          source={images.icons.star}
          container={{
            backgroundColor: colors.purple,
          }}
          onPress={handleDialog}
        />
        <ColorButton
          source={images.icons.correct}
          container={{
            backgroundColor: colors.green,
          }}
          onPress={handleDialog}
        />
      </View>
      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading="Buy Subscription"
        subheading="To use this feature you need to upgrade your membership to one of our paid plans."
        status="warning"
        button={[
          {
            text: 'Upgrade',
            onPress: () => {
              setDialogVisible(false);
              navigate('DrawerNavigation', { screen: 'SubscriptionStack' });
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
    </View>
  );
};
export default HomeCard;
