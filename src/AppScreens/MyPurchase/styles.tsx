import { StyleSheet } from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import { fonts } from '../../Assets/Fonts';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: widthPixel(50),
    paddingHorizontal: widthPixel(15),
    height: heightPixel(45),
    borderWidth: 1,
    borderColor: colors.gray,
  },
  input: {
    flex: 1,
    color: '#000',
    fontFamily: fonts.PlusJakartaSans.semibold
  },
  iconWrapper: {
    backgroundColor: colors.orange,
    borderRadius: 20,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 14,
    height: 14,
    tintColor: '#fff',
  },
  giftStorePromoHeading: {
    textAlign: 'center',
    color: colors.darkBlack,
    paddingHorizontal: widthPixel(20),
    marginBottom: -heightPixel(19),
    fontFamily: fonts.PlusJakartaSans.bold,
    fontSize: 18,
  },
});
export default styles;
