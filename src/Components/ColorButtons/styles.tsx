import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {font, heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {fonts} from '../../Assets/Fonts';

const styles = StyleSheet.create({
  main: {
    flex: 1,
    // backgroundColor: 'yellow',
  },
  container: {
    // backgroundColor: 'green',
    width: widthPixel(56),
    height: heightPixel(56),
    borderRadius: widthPixel(28),
  },
  icon: {
    width: widthPixel(25),
    height: heightPixel(28),
    resizeMode: 'contain',
    marginTop: heightPixel(10),
    alignSelf: 'center',
  },
});

export default styles;
