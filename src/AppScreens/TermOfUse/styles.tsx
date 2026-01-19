import {StyleSheet} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    padding: heightPixel(10),
    // backgroundColor: 'red',
    width: '100%',
  },
  title: {
    textAlign: 'left',
    alignSelf: 'flex-start',
    color: '#333333',
    marginBottom: vh * 0.5,
  },
  subheading: {
    textAlign: 'left',
    marginTop: vh,
    alignSelf: 'flex-start',
    marginBottom: vh * 2,
  },
  rememberText: {
    marginLeft: vw * 2,
    color: '#242E49',
    textDecorationLine: 'underline',
    // fontSize: 16,
  },
  assetStyle: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '100%',
    marginVertical: vh * 2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  forget: {
    color: colors.purple,
    textDecorationLine: 'underline',
    alignSelf: 'center',
    marginTop: vh * 5,
  },
  cameraWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },

  camera: {
    width: widthPixel(30),
    height: heightPixel(29),
    resizeMode: 'contain',
  },

  image: {
    width: widthPixel(120),
    height: heightPixel(120),
    borderRadius: heightPixel(60),
    resizeMode: 'contain',
    alignItems: 'center',
    marginTop: vh * 2,
  },
  login: {
    color: colors.orange,
    marginLeft: vh * 0.4,
  },
  text: {
    color: '#5494DA',
  },
  text2: {
    textAlign: 'left',
    alignSelf: 'flex-start',
    width: '50%',
    marginTop: vh * 4,
  },
  text3: {
    textAlign: 'left',
    alignSelf: 'flex-start',
    width: '50%',
    color: 'black',
    fontWeight: '500',
    marginTop: vh * 2,
  },
  infoRow: {
    width: '100%',
    marginTop: vh * 2,
  },
  label: {
    fontSize: 15,
    width: '70%',
    color: '#242E49',
    fontWeight: '600',
  },
  value: {
    fontSize: 13,
    color: '#666666',
    width: '70%',
  },
  flagIcon: {
    width: widthPixel(15),
    height: heightPixel(15),
    resizeMode: 'contain',
    marginLeft: vh,
    marginBottom: vh,
  },
  buyButton: {
    backgroundColor: colors.orange,
    paddingVertical: vh,
    paddingHorizontal: vw * 6,
    borderRadius: vh * 4,
    alignSelf: 'flex-start',
    marginTop: vh * 2,
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  divder: {
    height: 1,
    backgroundColor: 'rgba(51, 51, 51, 0.3)',
    marginVertical: 20,
    width: '100%',
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: vh,
  },

  question: {
    fontSize: 12,
    marginBottom: vh,
  },
  recorder: {
    width: widthPixel(37.95),
    height: heightPixel(63.26),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: vh * 5,
  },
  //   text: {
  //     color: colors.borderCircle,
  //   },
  buttoncontainer2: {
    width: widthPixel(341.94),
    height: heightPixel(81.68),
    borderRadius: widthPixel(10),
    borderColor: colors.borderCircle,
    backgroundColor: colors.secondary,
    borderWidth: 1,
  },
  circle: {
    width: widthPixel(38),
    height: heightPixel(38),
    borderRadius: widthPixel(19),
    backgroundColor: '#5494DA',
    marginRight: vh,
  },
  play: {
    width: widthPixel(14.41),
    height: heightPixel(19.66),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: vh,
  },
  sound: {
    width: widthPixel(265.38),
    height: heightPixel(54.98),
    resizeMode: 'contain',
    marginTop: vh * 1,
  },
  audioWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: vh * 2,
    marginTop: vh * 1,
    flex: 1,
  },
  timestampRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: vh * 2,
    marginBottom: vh * 1,
  },
  title1: {
    fontWeight: '700',
    marginLeft: 10,
    marginBottom: 8,
  },
  sub: {
    width: '75%',
    textAlign: 'center',
    marginBottom: vh * 2,
  },
  whiteConatiner: {
    width: widthPixel(355),
    borderRadius: widthPixel(20),
    height: heightPixel(340),
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    backgroundColor: '#FFFFFF',
    marginTop: vh * 2,
    padding: vh,
    // alignSelf: 'center',
  },
  other: {
    color: '#413EC1',
    textDecorationLine: 'underline',
  },
  para1: {
    textAlign: 'center',
    lineHeight: 22,
    paddingBottom: heightPixel(30),
  },
  postalimage: {
    height: heightPixel(133.35),
    width: widthPixel(140.93),
    resizeMode: 'contain',
    margin: 8,
  },
  line1: {
    borderBottomWidth: 1,
    width: '20%',
    marginTop: heightPixel(3),
    alignSelf: 'center',
  },
  line2: {
    borderBottomWidth: 1,
    width: '20%',
    marginTop: heightPixel(5),
    alignSelf: 'center',
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    marginBottom: heightPixel(12),
    paddingHorizontal: widthPixel(8),
  },
  bulletPoint: {
    fontSize: 14,
    color: '#333333',
    marginRight: widthPixel(8),
    marginTop: heightPixel(2),
  },
  bulletText: {
    flex: 1,
    lineHeight: heightPixel(22),
    textAlign: 'left',
    color: '#333333',
  },
});
