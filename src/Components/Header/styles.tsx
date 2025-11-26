import {StyleSheet} from 'react-native';
import {vh, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  title: {
    textAlign: 'left',
    alignSelf: 'flex-start',
    color: '#333333',
    marginLeft: widthPixel(-8),
  },
  verifyIcon: {
    width: widthPixel(40),
    height: widthPixel(40),
    resizeMode: 'contain',
    marginLeft: 0,
    alignSelf: 'flex-start',
    marginRight: widthPixel(70),
  },
  subheading: {
    textAlign: 'left',
    marginTop: vh,
    alignSelf: 'flex-start',
    marginBottom: widthPixel(15),
    marginLeft: widthPixel(-8),
  },
  required: {
    color: colors.orange,
  },
});
