import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';

export const styles = StyleSheet.create({
  container: {
    width: widthPixel(325),
    backgroundColor: colors.secondary,
    borderRadius: widthPixel(10),
    marginBottom: heightPixel(15),
    paddingVertical: heightPixel(10),
    paddingHorizontal: widthPixel(5),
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
  ReminderTitle: {
    marginTop: heightPixel(10),
    marginLeft: widthPixel(20),
  },
  subtext: {
    marginTop: heightPixel(2),
    marginLeft: widthPixel(20),
    marginVertical: 0,
  },
  icon: {
    height: heightPixel(20),
    width: widthPixel(20),
    resizeMode: 'contain',
    // backgroundColor: 'blue',
  },
  icon2: {
    height: heightPixel(20),
    width: widthPixel(20),
    resizeMode: 'contain',
    // backgroundColor: 'red',
    marginLeft: widthPixel(7),
  },
  icon3: {
    height: heightPixel(10),
    width: widthPixel(10),
    resizeMode: 'contain',
    // backgroundColor: 'red',
    marginLeft: widthPixel(7),
  },
});
