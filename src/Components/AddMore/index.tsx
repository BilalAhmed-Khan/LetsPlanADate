import React, {FC} from 'react';
import {Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import Row from '../Row';
import Text from '../Text';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';
import {images} from '../../Assets/Images';
import { useTranslation } from 'react-i18next';

interface IAddMore {
  onPress: () => void;
}

export const AddMore: FC<IAddMore> = ({onPress}) => {
  const { t } = useTranslation('onboarding');
  return (
    <TouchableOpacity onPress={onPress}>
      <Row>
        <View style={styles.btn_style}>
          <Image source={images.icons.black} style={styles.icon_style} />
        </View>
        <Text size={14} family="PlusJakartaSans" style={styles.text}>
          {t('recentPictures.addMore')}
        </Text>
      </Row>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn_style: {
    borderRadius: heightPixel(7.51),
    height: heightPixel(24),
    width: heightPixel(24),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.black,
    marginLeft: widthPixel(11),
    // backgroundColor: colors.primary,
  },
  icon_style: {
    width: heightPixel(18.28),
    height: heightPixel(18.28),
    resizeMode: 'contain',
    tintColor: colors.black,
  },
  text: {
    marginLeft: vw * 2,
  },
});
