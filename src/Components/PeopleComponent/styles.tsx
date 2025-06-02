import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {font, heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {fonts} from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    width: widthPixel(337),
    height: heightPixel(56),
    borderRadius: widthPixel(10),
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    backgroundColor: 'white',
    justifyContent: 'center',
  },
  icon: {
    width: widthPixel(40),
    height: heightPixel(40),
    borderRadius: widthPixel(20),
    resizeMode: 'contain',
    marginRight: widthPixel(10),
  },
  text: {
    fontWeight: '700',
  },
  text2: {
    color: '#A5A5A5',
  },
});

export default styles;
