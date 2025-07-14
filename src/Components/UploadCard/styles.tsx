import {StyleSheet} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    width: widthPixel(104),
    height: heightPixel(150),
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#1B9EF6',
    borderRadius: vh * 2,
  },
  image: {
    width: widthPixel(40),
    height: heightPixel(40),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: vh * 7,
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
    fontSize: 16,
  },
  assetStyle: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '70%',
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
  cross:{
    position: 'absolute',
    top: heightPixel(8),
    right: widthPixel(50),
    width: widthPixel(11),
    height: heightPixel(11),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop:heightPixel(60),    
  },
});

