import { StyleSheet } from 'react-native';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    // width: '100%',
    flex: 1,
    // flexGrow: 1,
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

  divder: {
    height: 1,
    backgroundColor: 'rgba(51, 51, 51, 0.3)',
    marginVertical: 20,
    width: '100%',
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: vh,
    alignSelf: 'flex-start',
    textAlign: 'left',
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
    marginBottom: vh * 4,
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
  dummy: {
    width: widthPixel(175),
    height: heightPixel(156),
    // borderRadius: widthPixel(30),
    resizeMode: 'contain',
    alignItems: 'center',
    marginTop: heightPixel(30),
    // backgroundColor: 'red',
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
  chattext: {
    textAlign: 'center',
    width: '80%',
    lineHeight: 25,
    marginTop: vh * 3,
  },
  headers: {
    textAlign: 'left',
    alignSelf: 'flex-start',
    marginVertical: heightPixel(20),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: vh * 5,
  },
  loadingText: {
    marginTop: vh * 2,
    color: '#666666',
    textAlign: 'center',
  },
  errorText: {
    color: '#FF3B30',
    textAlign: 'center',
    marginTop: vh * 5,
    paddingHorizontal: vw * 5,
  },
  emptyStateContainer: {
    paddingVertical: vh * 3,
    paddingHorizontal: vw * 5,
    alignItems: 'center',
  },
  emptyStateText: {
    color: '#999999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
