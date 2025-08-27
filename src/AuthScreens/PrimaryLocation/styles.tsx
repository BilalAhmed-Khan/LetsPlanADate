import { StyleSheet } from 'react-native';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

export const styles = StyleSheet.create({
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
  },
  assetStyle: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '60%',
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
  text: {
    marginBottom: vh * 2,
  },
  imageConatiner: {
    width: widthPixel(333),
    height: heightPixel(454),
    borderRadius: widthPixel(20),
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: vh * 2,
  },
  image: {
    width: widthPixel(333),
    height: heightPixel(454),
  },
  locationMarker: {
    position: 'absolute',
    top: '30%',
    right: '35%',
    width: widthPixel(122.4),
    height: widthPixel(122.4),
    resizeMode: 'contain',
  },
  whiteConatiner: {
    width: widthPixel(333),
    borderRadius: widthPixel(20),
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    backgroundColor: '#FFFFFF',
    marginTop: vh * 2,
    padding: vh,
    paddingBottom: vh * 2.5,
    alignItems: 'center'
  },
});
