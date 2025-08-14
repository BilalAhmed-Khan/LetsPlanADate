import { StyleSheet } from 'react-native';
import { heightPixel, vh, vw } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

export const styles = StyleSheet.create({
  linearGradient: {
    width: '100%',
    height: '100%',
    borderRadius: vh * 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  btnStyle: {
    width: '100%',
    height: heightPixel(56),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: vh * 2,
    backgroundColor: colors.orange,
    borderRadius: vh * 4,
  },
  icon_style: {
    height: heightPixel(22),
    width: heightPixel(22),
    resizeMode: 'contain',
    marginTop: vh,
    marginLeft: vw * 3,
  },
  textStyle: {
    color: 'white',
    // marginRight: vw * 3,
    textAlign: 'center',
    // marginBottom: heightPixel(-5),
  },
  secondary_style: {
    borderWidth: 2,
    borderColor: colors.orange,
    color: colors.orange,
  },
});
