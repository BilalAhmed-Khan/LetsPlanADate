import { StyleSheet } from 'react-native';
import { colors } from '../../Utils/color';
import { font, heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import { fonts } from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.secondary,
    borderColor: colors.primary,
    borderWidth: heightPixel(2),
    borderRadius: widthPixel(10),
    marginBottom: heightPixel(16),
  },
  double: {
    width: widthPixel(14),
    height: heightPixel(15.52),
    resizeMode: 'contain',
    marginLeft: 'auto',
  },
  image: {
    height: heightPixel(40),
    width: heightPixel(40),
    marginRight: widthPixel(10),
    resizeMode: 'contain'
  },
});

export default styles;
