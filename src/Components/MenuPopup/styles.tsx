import { Platform, StyleSheet } from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { fonts } from '../../Assets/Fonts';
import { colors } from '../../Utils/color';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    backgroundColor: 'transparent',
    width: '100%',
  },
  menu: {
    backgroundColor: '#fff',
    borderRadius: widthPixel(10),
    padding: widthPixel(10),
    width: widthPixel(130),
    marginTop: Platform.OS === 'ios' ? heightPixel(80) : heightPixel(50),
    marginRight: widthPixel(20),
    maxHeight: heightPixel(280),
  },
  item: { paddingVertical: heightPixel(6), borderBottomWidth: 1.5, borderBottomColor: '#2022264D' },
  text: {
    textAlign: 'center',
    color: colors.black,
  },
});

export default styles;
