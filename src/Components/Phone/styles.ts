import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {font, heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {fonts} from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    marginTop: vh * 2,
    width: '100%',
    // backgroundColor: 'red',
  },
  label: {
    fontSize: 14,
    color: colors.darkBlack,
    marginTop: vh * 0.3,
    marginHorizontal: vh,
    marginVertical: vh * 0.4,
  },
  textinput: {
    height: heightPixel(60),
    alignItems: 'center',
    overflow: 'hidden',
    width: '100%',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: widthPixel(500),
    borderWidth: 1.5,
    borderColor: 'white',
    paddingLeft: vw * 5,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  textContainerStyle: {
    backgroundColor: 'white',
    alignItems: 'center',
    borderTopRightRadius: heightPixel(25),
    borderBottomRightRadius: heightPixel(25),
    height: '100%',
    paddingHorizontal: vw * 2,
    justifyContent: 'center',
  },
  textInputStyle: {
    color: colors.black,
    fontSize: 14,
    fontFamily: fonts.JosefinSans.semibold,
    lineHeight: font(25),
    marginVertical: '2%',
    textAlignVertical: 'center',
    fontWeight: '400',
    verticalAlign: 'middle',
    height: '200%',
    paddingVertical: 1,
  },
  codeTextStyle: {
    color: colors.black,
    fontSize: 16,
    fontFamily: fonts.JosefinSans.semibold,
    fontWeight: '600',
    alignSelf: 'center',
  },
  required: {
    color: colors.orange,
  },
  labelcontainer: {
    flexDirection: 'row',
  },
  error: {
    color: colors.red,
    marginTop: vh * 1,
    marginLeft: vw * 9,
  },
});

export default styles;
