import {StyleSheet} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    width: widthPixel(336),
    height: heightPixel(56),
    backgroundColor: 'white',
    borderColor: '#1B9EF6',
    borderWidth: 1,
    borderRadius: widthPixel(10),
    justifyContent: 'center',
    paddingHorizontal: widthPixel(10),
    marginBottom: heightPixel(10),
  },
  image: {
    width: widthPixel(29),
    height: heightPixel(22.39),
    resizeMode: 'contain',
    marginRight: widthPixel(8),
  },
  text: {
    marginVertical: 0,
    paddingVertical: 0,
  },
  buyButton: {
    backgroundColor: '#F05209',
    borderRadius: widthPixel(20),
    width: widthPixel(100),
    height: heightPixel(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  buyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
