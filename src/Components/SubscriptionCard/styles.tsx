import { StyleSheet } from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    width: "100%",
    borderRadius: widthPixel(20),
    borderWidth: 1,
    borderColor: '#1B9EF6',
    paddingVertical: heightPixel(15),
    paddingHorizontal: widthPixel(20),
    // marginBottom: heightPixel(20),
  },
  pastCard: {
    borderColor: '#D3D3D3', // light gray for past
    backgroundColor: '#F5F7FA',
  },
  mainText: {
    color: '#000',
  },
  label: {
    color: '#000',
    marginBottom: heightPixel(2.5)
  },
  value: {
    fontSize: 14,
    color: '#666666',
  },
  coinIcon: {
    width: widthPixel(16),
    height: widthPixel(16),
    resizeMode: 'contain',
  },
});
