import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {heightPixel, widthPixel} from '../../Utils/helpers';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    overflow: 'hidden',
    width: widthPixel(260),
    height: heightPixel(35),
    borderRadius: widthPixel(30),
    borderWidth: 1,
    borderColor: colors.orange,
  },
  button: {
    flex: 1,

    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: colors.orange,
  },
  inactiveButton: {
    backgroundColor: 'transparent',
  },
  // buttonText: {
  //   fontWeight: 'bold',
  // },
  activeText: {
    color: 'white',
    marginTop: heightPixel(10),
    // textTransform: 'uppercase',
  },
  inactiveText: {
    color: colors.orange,
    marginTop: heightPixel(10),
  },
});
export default styles;
