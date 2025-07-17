import {Platform, StyleSheet} from 'react-native';
import {font, heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';
import {fonts} from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    marginTop: vh * 3,
    // marginBottom: vh,
    width: '100%',
    // zIndex: -99,
  },
  row: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  label: {
    fontSize: 14,
    color: colors.darkBlack,
    marginTop: vh * 0.3,
    marginHorizontal: vh,
    marginVertical: vh * 0.4,
  },
  required: {
    fontSize: vh * 1.6,
    color: '#FF6700',
    // backgroundColor: 'red',
    right: heightPixel(4),
    top: heightPixel(1),
  },
  textInputContainer: {
    paddingHorizontal: vw * 1.5,
    borderRadius: vh * 4,
    borderWidth: 1.5,
    borderColor: 'white',
    width: '100%',
    height: heightPixel(56),
    backgroundColor: 'white',
  },
  leftIcon: {
    width: '10%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: vw * 1,
  },
  textInput: {
    paddingTop: vh * 1.5,
    // height: heightPixel(56),
    height: '100%',
    fontSize: 16,
    alignSelf: 'center',
    color: colors.darkBlue,
    width: '100%',
    fontFamily: fonts.JosefinSans.semibold,
    paddingVertical: vh * 1.5,
  },
  eyeView: {
    width: '10%',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    paddingRight: vw * 1,
    marginTop:heightPixel(1.2),
  },
  eyeImage: {
    tintColor: colors.darkBlue,
    width: '65%',
    height: '65%',
    resizeMode: 'contain',
  },
  rightIcon: {
    width: '45%',
    height: '45%',
    resizeMode: 'contain',
  },
  inheritContainer: {
    width: '65%',
    height: '65%',
    resizeMode: 'contain',
    tintColor: colors.placeholder,
  },
  errorText: {
    color: 'red',
    marginTop: vh * 0.7,
    marginLeft: vw * 1.5,
  },
});
export default styles;
