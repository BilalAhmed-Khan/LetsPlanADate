import { StyleSheet } from 'react-native';
import { colors } from '../../Utils/color';
import { vh } from '../../Utils/helpers';

export const styles = StyleSheet.create({
  mainStyle: {
    borderWidth: 1.6,
    borderColor: colors.darkBlue,
    borderRadius: vh * 0.6,
    width: vh * 2,
    height: vh * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tickStyle: {
    width: '70%',
    height: '70%',
    backgroundColor: '#F05209',
    resizeMode: 'contain',
  },
});
