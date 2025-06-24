import {StyleSheet} from 'react-native';
import {heightPixel, widthPixel} from '../../Utils/helpers';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: heightPixel(16),
  },
  card: {
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    borderRadius: widthPixel(12),
    width: widthPixel(340),
    padding: widthPixel(16),
  },
  selectedCard: {
    backgroundColor: '#F0FAFF',
  },
  unselectedCard: {
    backgroundColor: 'transparent',
  },
  circle: {
    width: widthPixel(18),
    height: widthPixel(18),
    borderRadius: widthPixel(9),
    borderWidth: 1.5,
    borderColor: '#5494DA',
    marginRight: widthPixel(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedCircle: {
    backgroundColor: '#5494DA',
  },
  checkmarkIcon: {
    width: widthPixel(10),
    height: widthPixel(10),
    tintColor: 'white',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#000',
  },
  description: {
    color: '#444',
    fontSize: 14,
    marginTop: heightPixel(2),
  },
  price: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: '#1B9EF6',
    marginLeft: widthPixel(6),
    fontSize: 13,
  },
  free: {
    color: 'orange',
    marginLeft: widthPixel(6),
    fontSize: 13,
  },
  bonus: {
    color: '#5494DA',
    marginTop: heightPixel(8),
    fontSize: 12,
  },
});
export default styles;
