import {StyleSheet} from 'react-native';
import {colors} from '../../Utils/color';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {fonts} from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: widthPixel(10),
    paddingHorizontal: widthPixel(15),
    height: heightPixel(175),
    width: widthPixel(333),
    marginTop: heightPixel(20),
    // marginLeft: widthPixel(20),
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    alignSelf: 'center',
  },
  stickerImage: {
    width: widthPixel(98),
    height: heightPixel(131),
    resizeMode: 'contain',
    borderRadius: widthPixel(10),
    marginRight: widthPixel(10),
  },
  infoSection: {
    flex: 1,
    justifyContent: 'center',
    height: '90%',
    paddingVertical: heightPixel(8),
  },

  title: {
    fontFamily: fonts.JosefinSans.semibold,
    fontSize: 16,
    marginBottom: heightPixel(6),
  },

  description: {
    color: '#666',
    fontSize: 12,
    // marginBottom: heightPixel(18),
    fontFamily: fonts.PlusJakartaSans.medium,
    marginBottom: heightPixel(8),
    lineHeight: 20,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  icon: {
    width: 18,
    height: 18,
    marginRight: 6,
    marginLeft: 8,
  },
  price: {
    fontWeight: '600',
    fontSize: 14,
  },
  quantityBox: {
    backgroundColor: '#fff',
    width: widthPixel(25),
    height: heightPixel(22),
    borderRadius: widthPixel(3),
    borderWidth: 1,
    borderColor: colors.primary,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  buyButton: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    marginTop: 6,
    marginRight: widthPixel(8),
  },
  buyIcon: {
    width: 22,
    height: 22,
    marginRight: 4,
  },
  buyText: {
    fontSize: 14,
    color: colors.black,
    fontWeight: 'bold',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: widthPixel(8),
  },

  circleButton: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderRadius: widthPixel(12.5),
    backgroundColor: '#1B9EF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: widthPixel(4),
  },

  circleButtonText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: 'bold',
  },
});
export default styles;
