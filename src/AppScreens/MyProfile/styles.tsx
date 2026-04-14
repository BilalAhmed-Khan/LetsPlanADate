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
    width: widthPixel(130),
    height: heightPixel(125),
    borderRadius: heightPixel(70),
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
    // width: '60%',
    color: '#242E49',
    fontWeight: '600',
    marginTop: heightPixel(5),
  },
  value: {
    fontSize: 13,
    color: '#666666',
    marginTop: heightPixel(2),
    // width: '55%',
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
    width: '92%',
    alignSelf: 'center'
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
    width: '100%',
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
    marginTop: heightPixel(12),
  },
  sound: {
    width: widthPixel(245),
    height: heightPixel(54.98),
    resizeMode: 'contain',
    // backgroundColor:'red',
    marginTop: heightPixel(10),
    marginRight: widthPixel(30),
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
    marginTop: heightPixel(10),
    marginRight: widthPixel(30),
  },
  circle: {
    width: widthPixel(38),
    height: heightPixel(38),
    borderRadius: widthPixel(38 / 2),
    backgroundColor: '#5494DA',
    marginRight: widthPixel(10),
    marginTop: heightPixel(12),
  },
  label2: {
    fontSize: 15,
    // width: '60%',
    color: '#242E49',
    fontWeight: '600',
    marginRight: widthPixel(10),
    marginTop: heightPixel(10),
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: vh * 2,
    color: colors.darkBlue,
  },
  hobbiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: vh * 2,
  },
  hobbyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '50%',
    marginBottom: heightPixel(4),
    paddingRight: widthPixel(8),
  },
  bulletPoint: {
    fontSize: 12,
    color: '#666666',
    marginRight: widthPixel(4),
    marginTop: heightPixel(1),
  },
  hobbyText: {
    fontSize: 12,
    color: '#666666',
    flex: 1,
    lineHeight: heightPixel(16),
  },
  sliderContainer: {
    flex: 1,
    marginLeft: widthPixel(10),
    marginRight: widthPixel(30),
    marginTop: heightPixel(10),
    justifyContent: 'center',
  },
  slider: {
    width: '100%',
    height: heightPixel(40),
  },
  waveformContainer: {
    flex: 1,
    marginLeft: widthPixel(10),
    marginRight: widthPixel(30),
    marginTop: heightPixel(10),
    height: heightPixel(54.98),
    justifyContent: 'center',
  },
  waveform: {
    width: '100%',
    height: heightPixel(54.98),
  },
  waveformVisualizer: {
    marginTop: heightPixel(10),
    marginRight: widthPixel(30),
  },
  naContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.secondary || '#f5f5f5',
    borderWidth: 1,
    borderColor: colors.borderCircle || '#e0e0e0',
  },
  personIcon: {
    width: widthPixel(60),
    height: heightPixel(60),
    resizeMode: 'contain',
    tintColor: '#666666',
  },
  naText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  naMessage: {
    fontSize: 12,
    color: '#666666',
    marginTop: heightPixel(5),
    marginBottom: heightPixel(10),
  },
  sectionContainer: {
    paddingHorizontal: '5%',
    marginBottom: heightPixel(10),
  },
});
