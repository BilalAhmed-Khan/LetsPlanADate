import { Image, TextInput, View } from 'react-native';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { styles } from './styles';
import { images } from '../../Assets/Images';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { useState } from 'react';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import { fonts } from '../../Assets/Fonts';
import { colors } from '../../Utils/color';

const ReferAFriend = () => {
  const [text, setText] = useState('');

  return (
    <AppWrapper scroll contentContainerStyle={{ marginTop: 0 }}>

      <Text
        size={16}
        weight="semibold"
        family="PlusJakartaSans"
        style={styles.subheader}>
        Refer your friends and earn 100 coins for each person you refer who gets
        a paid subscription
      </Text>
      <Image source={images.icons.refer} style={styles.image2} />

      <View
        style={{
          position: 'relative',
          width: widthPixel(327),
          height: heightPixel(56),
          marginTop: heightPixel(20),
          //   backgroundColor: 'red',
          //   borderWidth: 2,
        }}>
        <Text
          family="JosefinSans"
          weight="bold"
          size={14}
          style={styles.heading}>
          Referral Code<Text weight='bold' style={{ color: colors.red, fontSize: vh * 1.8 }}>*</Text>
        </Text>
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: 'white',
            borderRadius: widthPixel(500),
            borderWidth: 1,
            borderColor: '#1B9EF6',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '100%',
            paddingHorizontal: widthPixel(15),
          }}>
          <TextInput
            style={{
              flex: 1,
              fontFamily: 'JosefinSans-SemiBold',
              fontSize: 16,
              color: '#242E49',
              padding: 0,
            }}
            value={text}
            onChangeText={setText}
            placeholder="AbcXdf-1233"
            placeholderTextColor={'#242E49'}
          />
          <Button
            text="Copy"
            rightIcon={false}
            style={{
              backgroundColor: '#F05209',
              width: widthPixel(110),
              height: heightPixel(36),
              borderRadius: widthPixel(25),
              justifyContent: 'center',
              alignItems: 'center',
              // marginLeft: widthPixel(10),
              // padding: 0,
            }}
            textStyle={{
              height: '100%',
              width: '100%',
              marginBottom: heightPixel(2),
              fontSize: vh * 1.6,
              // marginRight: 0,
            }}
            onPress={() => { }}
          />
        </View>
      </View>
    </AppWrapper>
  );
};

export default ReferAFriend;
