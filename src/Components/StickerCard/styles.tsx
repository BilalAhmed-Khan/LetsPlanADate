import { StyleSheet } from 'react-native';
import { colors } from '../../Utils/color';
import { font, heightPixel, widthPixel } from '../../Utils/helpers';
import { fonts } from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    borderRadius: widthPixel(10),
    paddingHorizontal: widthPixel(15),
    paddingVertical: heightPixel(15),
    height: heightPixel(175),
    width: "100%",
    marginBottom: heightPixel(20),
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    gap: widthPixel(18)
  },
  stickerImage: {
    width: "100%",
    height: "100%",
    resizeMode: 'cover',
    borderRadius: widthPixel(10),
  },
  infoSection: {
    flex: 1,
    justifyContent: 'center',
    // height: '90%',
    // paddingVertical: heightPixel(8),
  },
  description: {
    color: '#333333',
    // marginBottom: heightPixel(18),
    // marginBottom: heightPixel(8),
    lineHeight: font(20),
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between",
    marginBottom: 6,
  },
  icon: {
    width: 18,
    height: 18,
    resizeMode: "contain"
  },
  price: {
    fontWeight: '600',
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
    textAlign: 'center',
  },
  buyButton: {
    justifyContent: "center",
    alignItems: "center"
  },
  buyIcon: {
    width: heightPixel(30),
    height: heightPixel(30),
    resizeMode: "contain"
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "center",
    gap: widthPixel(6)
    // marginRight: widthPixel(8),
  },

  circleButton: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderRadius: widthPixel(12.5),
    backgroundColor: '#1B9EF6',
    justifyContent: 'center',
    alignItems: 'center',
    // marginHorizontal: widthPixel(4),
  },
  circleButtonText: {
    color: colors.secondary,
    lineHeight: heightPixel(15)
  },
});
export default styles;
