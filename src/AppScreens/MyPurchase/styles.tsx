import {StyleSheet} from 'react-native';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: widthPixel(50),
    paddingHorizontal: widthPixel(15),
    height: heightPixel(45),
    width: widthPixel(340),
    marginTop: heightPixel(20),
    marginLeft: widthPixel(20),
    borderWidth: 1,
    borderColor: colors.gray,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#000',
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
});
export default styles;
