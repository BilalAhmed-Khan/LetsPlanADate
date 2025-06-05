import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {font, heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {fonts} from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    width: widthPixel(333),
    height: heightPixel(62),
    backgroundColor: colors.secondary,
    borderColor: colors.primary,
    borderWidth: 2,
    borderRadius: widthPixel(10),
    marginBottom: heightPixel(16),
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
});

export default styles;
