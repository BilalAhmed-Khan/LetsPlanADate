import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    width: widthPixel(333),
    borderRadius: widthPixel(20),
    borderWidth: 1,
    borderColor: '#1B9EF6',
    paddingVertical: heightPixel(15),
    paddingHorizontal: widthPixel(20),
    marginBottom: heightPixel(20),
  },
  pastCard: {
    borderColor: '#D3D3D3', // light gray for past
    backgroundColor: '#F5F7FA',
  },
  mainText: {
    marginBottom: heightPixel(15),
    color: '#000',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginTop: heightPixel(10),
  },
  value: {
    fontSize: 14,
    color: '#666666',
    marginTop: heightPixel(4),
  },
  coinIcon: {
    width: widthPixel(16),
    height: widthPixel(16),
    resizeMode: 'contain',
    marginTop: 2,
  },
});
