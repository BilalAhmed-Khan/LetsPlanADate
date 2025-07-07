import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';

export const styles = StyleSheet.create({
  container: {
    width: '50%',
    height: heightPixel(163),
    borderRadius: vh * 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: heightPixel(10),
    borderWidth: 2,
    marginBottom: 8,
    marginRight: widthPixel(8),
    // backgroundColor: 'red',
  },
  imageWrapper: {
    width: widthPixel(72),
    height: heightPixel(72),
    borderRadius: widthPixel(36),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: heightPixel(10),
  },
  image: {
    width: widthPixel(66),
    height: heightPixel(66),
    borderRadius: widthPixel(33),
    resizeMode: 'cover',
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  text: {
    textAlign: 'center',
    marginTop: 4,
  },
});
