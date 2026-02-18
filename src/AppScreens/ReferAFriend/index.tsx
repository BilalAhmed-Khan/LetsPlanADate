import {Image, TextInput, View} from 'react-native';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import {images} from '../../Assets/Images';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import Row from '../../Components/Row';
import Button from '../../Components/Button';
import {fonts} from '../../Assets/Fonts';
import {colors} from '../../Utils/color';
import {useGetUserProfileQuery} from '../../Redux/Apis/User';
import Clipboard from '@react-native-clipboard/clipboard';
import Toast from 'react-native-toast-message';
import {useTranslation} from 'react-i18next';

const ReferAFriend = () => {
  const {t} = useTranslation('common');
  const {data, isLoading} = useGetUserProfileQuery();
  const user = data?.data;
  const referralCode = user?.referral_code || user?.referralCode || '';

  const handleCopy = () => {
    if (referralCode) {
      Clipboard.setString(referralCode);
      Toast.show({
        type: 'success',
        text1: t('referFriend.toastTitle'),
        text2: t('referFriend.toastMessage'),
        position: 'top',
        visibilityTime: 2000,
      });
    }
  };

  return (
    <AppWrapper scroll contentContainerStyle={{marginTop: 0}}>

      <Text
        size={16}
        weight="semibold"
        family="PlusJakartaSans"
        style={styles.subheader}>
        {t('referFriend.description')}
      </Text>
      <Image source={images.icons.refer} style={styles.image2} />

      <View
        style={{
          position: 'relative',
          width: widthPixel(327),
          height: heightPixel(56),
          marginTop: heightPixel(20),
        }}>
        <Text
          family="JosefinSans"
          weight="bold"
          size={14}
          style={styles.heading}>
          {t('referFriend.label')}
          <Text
            weight="bold"
            style={{color: colors.red, fontSize: vh * 1.8}}>
            *
          </Text>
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
            value={referralCode}
            placeholder={
              isLoading
                ? t('referFriend.loadingPlaceholder')
                : t('referFriend.codePlaceholder')
            }
            placeholderTextColor={'#242E49'}
            editable={false}
          />
          <Button
            text={t('referFriend.copyButton')}
            rightIcon={false}
            style={{
              backgroundColor: '#F05209',
              width: widthPixel(110),
              height: heightPixel(36),
              borderRadius: widthPixel(25),
              justifyContent: 'center',
              alignItems: 'center',
            }}
            textStyle={{
              height: '100%',
              width: '100%',
              marginBottom: heightPixel(2),
              fontSize: vh * 1.6,
            }}
            onPress={handleCopy}
            disabled={!referralCode || isLoading}
          />
        </View>
      </View>
    </AppWrapper>
  );
};

export default ReferAFriend;
