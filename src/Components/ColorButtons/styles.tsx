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
    width: widthPixel(20),
    height: heightPixel(20),
    resizeMode: 'contain',
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: vh * 2,
  },
});

export default styles;
