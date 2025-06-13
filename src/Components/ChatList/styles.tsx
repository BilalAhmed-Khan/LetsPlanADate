import {StyleSheet} from 'react-native';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export default StyleSheet.create({
  chatItem: {
    flexDirection: 'row',
    width: widthPixel(345),
    height: heightPixel(85),
    padding: 12,
    borderRadius: widthPixel(15),
    backgroundColor: '#fff',
    marginTop: vh * 2,
  },
  avatar: {
    width: widthPixel(56),
    height: heightPixel(56),
    borderRadius: widthPixel(26),
    marginRight: vh * 2,
  },
  chatInfo: {
    flex: 1,
    justifyContent: 'center',
    // backgroundColor: 'green',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginRight: vh,
  },
  name: {
    color: '#333',
  },
  time: {
    color: '#8A8A8F',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  message: {
    color: '#8A8A8F',
    flex: 1,
    fontSize: 13,
  },
  unreadBadge: {
    backgroundColor: colors.orange,
    borderRadius: widthPixel(18 / 2),
    height: heightPixel(18),
    width: widthPixel(18),
    marginRight: vh,
    alignSelf: 'center',
  },
  unreadText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: heightPixel(2),
  },
});
