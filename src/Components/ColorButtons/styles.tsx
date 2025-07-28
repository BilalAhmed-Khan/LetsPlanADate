import {StyleSheet} from 'react-native';
import {heightPixel, widthPixel} from '../../Utils/helpers';

const styles = StyleSheet.create({
  container: {
    width: widthPixel(56),
    height: heightPixel(56),
    borderRadius: widthPixel(28),
    alignItems: 'center',
    justifyContent: 'center',
    padding: heightPixel(15),
  },
  icon: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default styles;
