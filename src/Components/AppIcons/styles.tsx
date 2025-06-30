import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {font, heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {fonts} from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    width: widthPixel(53.07),
    height: heightPixel(53.07),
    backgroundColor: colors.secondary,
    borderRadius: widthPixel(53.07 / 2),
    margin: heightPixel(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  double: {
    width: widthPixel(14),
    height: heightPixel(15.52),
    resizeMode: 'contain',
    // backgroundColor: 'red',
    marginLeft: 'auto',
  },

  text: {
    marginLeft: widthPixel(10),
    marginTop: heightPixel(-3),
  },
  image: {
    width: widthPixel(40),
    height: heightPixel(40),
    resizeMode: 'contain',
  },
});

export default styles;
