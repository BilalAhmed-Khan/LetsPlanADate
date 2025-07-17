import { StyleSheet } from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';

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
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: heightPixel(28),
    height: heightPixel(28),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default styles;
