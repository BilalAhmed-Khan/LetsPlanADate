import {StyleSheet} from 'react-native';
import {vh, vw} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  title: {
    textAlign: 'left',
    alignSelf: 'flex-start',
    color: '#333333',
    marginBottom: vh * 0.5,
  },
  subheading: {
    textAlign: 'left',
    marginTop: vh,
    alignSelf: 'flex-start',
    marginBottom: vh * 2,
  },
  rememberText: {
    marginLeft: vw * 2,
    color: '#242E49',
    fontSize: 16,
  },
  assetStyle: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '100%',
    marginVertical: vh * 2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  forget: {
    color: colors.orange,
    textDecorationLine: 'underline',
    alignSelf: 'center',
  },
  forget2: {
    color: colors.orange,
    alignSelf: 'center',
  },
});
