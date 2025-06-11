import {colors} from '@Utils/color';
import {heightPixel, vh, vw} from '@Utils/helpers';
import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  buttonStyle: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    width: heightPixel(20),
    height: heightPixel(20),
    resizeMode: 'contain',
  },
  topView: {
    backgroundColor: colors.white,
    height: vh * 0.5,
    width: vw * 8,
    borderBottomRightRadius: vh,
    borderBottomLeftRadius: vh,
    position: 'absolute',
    top: 0,
  },
  icon_box: {
    width: heightPixel(50),
    height: heightPixel(50),
    borderRadius: heightPixel(25),
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  main_style: {
    position: 'absolute',
    flexDirection: 'row',
    height: heightPixel(70),
    borderRadius: heightPixel(40),
    backgroundColor: 'white',
    bottom: heightPixel(20),
    alignSelf: 'center',
    width: '90%',
    justifyContent: 'space-evenly',
    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.25)',
    shadowColor: colors.black,
  },
});
