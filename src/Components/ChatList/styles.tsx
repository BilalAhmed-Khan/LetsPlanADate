import { StyleSheet } from 'react-native';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

export default StyleSheet.create({
  chatItem: {
    flexDirection: 'row',
    width: "100%",
    height: heightPixel(85),
    padding: 12,
    borderRadius: widthPixel(15),
    backgroundColor: '#fff',
    marginTop: vh * 2,
    alignItems: "center"
  },
  avatar: {
    width: widthPixel(56),
    height: heightPixel(56),
    borderRadius: widthPixel(26),
    marginRight: widthPixel(10)
  },
  chatInfo: {
    flex: 1,
    justifyContent: 'center',
    // backgroundColor: 'green',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center"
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
    color: colors.lightestGray,
    flex: 1, // ADD THIS - allows text to take available space and shrink
    marginRight: 8, // ADD THIS - gives space between text and badge
  },
  unreadBadge: {
    backgroundColor: colors.orange,
    borderRadius: widthPixel(18 / 2),
    height: heightPixel(18),
    width: widthPixel(18),
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0
  },
  unreadText: {
    color: '#fff',
  },
});
