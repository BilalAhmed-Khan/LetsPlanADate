import {StyleSheet} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    width: widthPixel(336),
    // height: heightPixel(56),
    backgroundColor: 'white',
    borderColor: '#1B9EF6',
    borderWidth: 1,
    borderRadius: widthPixel(10),
    justifyContent: 'center',
    paddingHorizontal: widthPixel(10),
    marginBottom: heightPixel(10),
  },
  image: {
    width: widthPixel(98),
    height: heightPixel(79),
    resizeMode: 'contain',
    marginInline: heightPixel(10),
    // marginRight: widthPixel(8),
    marginTop: heightPixel(10),
  },
  image2: {
    width: widthPixel(98),
    height: heightPixel(79),
    resizeMode: 'contain',
    // marginRight: widthPixel(8),
    marginTop: heightPixel(10),
  },
  text: {
    marginVertical: 0,
    paddingVertical: 0,
  },
  whiteconatiner: {
    width: widthPixel(333),
    // height: heightPixel(203),
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: '#1B9EF6',
    borderRadius: widthPixel(10),
    padding: heightPixel(20),
    marginTop: heightPixel(10),
  },
  question: {
    // textAlign: 'center',
    paddingBottom: heightPixel(3),
    lineHeight: 22,
  },
});
