import { StyleSheet } from 'react-native';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

export const styles = StyleSheet.create({
  icon: {
    width: heightPixel(24),
    height: heightPixel(24),
    resizeMode: 'contain',

    // tintColor: colors.black,
  },
  icon_box: {
    height: heightPixel(44),
    width: heightPixel(44),
    borderRadius: heightPixel(22),
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: widthPixel(12),
    backgroundColor: colors.black,
  },
  icon_box_back: {
    height: heightPixel(44),
    width: heightPixel(44),
    borderRadius: heightPixel(22),
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: widthPixel(16),
    borderWidth: 1,
    
    // backgroundColor: 'red',H
  },
  right_box: {
    backgroundColor: colors.secondary,
    marginHorizontal: widthPixel(8),
  },
  right_icon_wrapper: {
    height: heightPixel(44),
    width: heightPixel(44),
    borderRadius: heightPixel(44/2),
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: widthPixel(12),
    borderColor:colors.black,
    borderWidth:1,
  },
  skip_button: {
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(8),
    marginRight: widthPixel(16),
    borderRadius: heightPixel(20),
  },
  skip_text: {
    color: '#413EC1',
    textAlign: 'center',
    textDecorationLine:'underline',
  },
  logo: {
    width: widthPixel(80),
    height: heightPixel(40),
    resizeMode: 'contain',
  },
  bell_box: {
    width: heightPixel(44),
    height: heightPixel(44),
    borderRadius: heightPixel(22),
    backgroundColor: colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: widthPixel(12),
  },
  bell: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  title: {
    fontSize: heightPixel(18),
    textTransform: 'capitalize',
    color: colors.black,
    maxWidth: widthPixel(280),
    textAlign: 'center',
    lineHeight: heightPixel(22),
    letterSpacing: 0.5,
  },
  header: {
    height: heightPixel(100),
    elevation: 0,
    shadowOpacity: 0,
    backgroundColor: colors.secondary,
    // borderBottomWidth: 1,
    // borderBottomColor: colors.lightGray,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  titleImage: {
    width: heightPixel(32),
    height: heightPixel(32),
    marginRight: widthPixel(8),
  },
  hitSlop: {
    top: heightPixel(25),
    bottom: heightPixel(25),
    left: widthPixel(25),
    right: widthPixel(25),
  },
  drawer: {
    marginLeft: '7.5%',
    alignItems: 'center',
    width: widthPixel(40),
    height: widthPixel(40),
    justifyContent: 'center',
    backgroundColor: '#F0E2C7',
    borderRadius: widthPixel(100),
  }
});