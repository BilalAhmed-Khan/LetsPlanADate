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
  assetStyle: {
    flexDirection: 'row',
    width: '100%',
    marginVertical: vh * 2,
    alignSelf: 'center',
    justifyContent: 'space-between',
  },
  forget: {
    color: colors.orange,
    textDecorationLine: 'underline',
    alignSelf: 'center',
  },
  backtologin: {
    color: colors.purple,
    textDecorationLine: 'underline',
    alignSelf: 'center',
    marginTop: vh * 3,
  },
});
