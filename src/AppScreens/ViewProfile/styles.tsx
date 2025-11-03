import {StyleSheet} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    // width: '100%',
    flex: 1,
    // flexGrow: 1,
    // backgroundColor: 'red',
    marginTop: heightPixel(4),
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
    color: '#666666',
  },
  infoRow: {
    width: '100%',
    marginTop: vh * 2,
  },
  label: {
    fontSize: 15,
    width: '50%',
    color: '#242E49',
    fontWeight: '600',
  },
  value: {
    fontSize: 13,
    color: '#666666',
    width: '55%',
  },
  flagIcon: {
    width: widthPixel(20),
    height: heightPixel(20),
    resizeMode: 'contain',
    marginRight: 10,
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
    fontSize: 16,
    // fontWeight: '600',
    marginBottom: vh,
    alignSelf: 'flex-start',
    textAlign: 'left',
    color: '#242E49',
    // backgroundColor: 'red',
  },

  question: {
    fontSize: 12,
    marginBottom: vh * 2,
    alignSelf: 'flex-start',
    textAlign: 'left',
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
    marginTop: vh,
  },
 
  play: {
    width: widthPixel(15),
    height: heightPixel(15),
    resizeMode: 'contain',
    alignSelf: 'center',
       marginTop:heightPixel(12),
  },
  sound: {
    width: widthPixel(245),
    height: heightPixel(54.98),
    resizeMode: 'contain',
    // backgroundColor:'red',
    marginTop:heightPixel(10),
    marginRight:widthPixel(30),
  },
  audioWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: vh * 2,
    flex: 1,
  },
  timestampRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: vh * 2,
    marginBottom: vh * 1,
  },

  coinIcon: {
    width: widthPixel(18),
    height: heightPixel(18),
    resizeMode: 'contain',
    marginLeft: widthPixel(7),
  },
  sound2: {
    width: widthPixel(15),
    height: heightPixel(15),
    resizeMode: 'contain',
    // backgroundColor:'red',
    marginTop:heightPixel(10),
    marginRight:widthPixel(30),
  },
  circle: {
    width: widthPixel(38),
    height: heightPixel(38),
    borderRadius: widthPixel(38/2),
    backgroundColor: '#5494DA',
    marginRight:widthPixel(10),
    marginTop:heightPixel(12),
  },
  dummy: {
    width: widthPixel(343),
    height: heightPixel(348),
    borderRadius: widthPixel(30),
  },
  name: {
    textAlign: 'left',
    marginTop: vh * 2,
    fontWeight: '600',
  },
  verified: {
    width: widthPixel(22),
    height: heightPixel(22),
    marginTop: vh * 2,
    marginLeft: vh,
  },
  pin: {
    width: widthPixel(20),
    height: heightPixel(20),
    alignSelf: 'flex-start',
  },
  title1: {
    fontWeight: '700',
    alignSelf: 'flex-start',
    marginTop: vh,
  },
});
