import {StyleSheet} from 'react-native';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import { fonts } from '../../Assets/Fonts';
import { colors } from '../../Utils/color';

const styles = StyleSheet.create({
  overlay: {flex: 1, justifyContent: 'flex-start', alignItems: 'flex-end',
    width :widthPixel(86),
    height: heightPixel(200),
    left: widthPixel(300),

  },
  menu: {
    backgroundColor: '#fff',
    borderRadius: widthPixel(10),
    padding: widthPixel(10),
    minWidth: widthPixel(110),
    marginTop: heightPixel(60),
    marginRight: widthPixel(20),
    maxHeight: heightPixel(350), 
  },
  item: {paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee'},
  text: {textAlign: 'center', fontSize: 10,
    fontFamily:fonts.PlusJakartaSans.semibold,
    fontWeight: '600',
    color: colors.darkBlue,
  },
});

export default styles;
