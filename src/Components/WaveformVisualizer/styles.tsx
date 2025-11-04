import { StyleSheet } from 'react-native';
import { widthPixel, heightPixel } from '../../Utils/helpers';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: heightPixel(54.98),
    width: widthPixel(245),
    paddingHorizontal: widthPixel(2),
  },
  bar: {
    width: widthPixel(6),
    borderRadius: widthPixel(3),
    backgroundColor: '#5494DA30',
    marginHorizontal: widthPixel(1),
  },
});

