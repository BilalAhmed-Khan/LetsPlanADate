import { StyleSheet } from 'react-native';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: vh,
    // backgroundColor: 'red',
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
    fontSize: 14,
    fontWeight: '600',
    marginBottom: vh,
  },

  question: {
    fontSize: 12,
    marginBottom: vh * 2,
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
  whitecontainer: {
    width: widthPixel(220.15),
    height: heightPixel(48.43),
    backgroundColor: colors.secondary,
    borderRadius: widthPixel(13.21),
    borderTopLeftRadius: widthPixel(1),
    justifyContent: 'center',
    // alignSelf:'flex-end',
    paddingHorizontal: vw * 4,
    // textAlign:'left'
    // paddingVertical: vh * 1

  },
  border: {
    // marginTop: heightPixel(5),
    // marginLeft: widthPixel(5),
    // width: '60%',
    // textAlign: 'center',
    textAlign: 'left',
    alignSelf: 'center',
    // gap: heightPixel(15),
  },
});
