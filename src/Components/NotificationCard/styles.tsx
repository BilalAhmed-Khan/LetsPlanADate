import { StyleSheet } from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';

export const styles = StyleSheet.create({
  container: {
    width: widthPixel(333),
    height: heightPixel(100),
    backgroundColor: 'white',
    borderColor: '#1B9EF6',
    borderWidth: 0.3,
    borderRadius: widthPixel(20),
    paddingHorizontal: widthPixel(15),
    paddingVertical: heightPixel(10),
    justifyContent: 'center',
    marginBottom: heightPixel(10),
  },
  description: {
    lineHeight: heightPixel(16),
    color: '#000',
    marginBottom: heightPixel(10),
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: widthPixel(12),
    height: heightPixel(12),
    resizeMode: 'contain',
  },
  footerText: {
    marginLeft: 4,
    color: '#333',
  },
  unreadText: {
    color: '#1B9EF6',
  },
  mark: {
    textDecorationLine: 'underline',
    textTransform: 'capitalize',
    // marginTop: heightPixel(10),
  },
});
