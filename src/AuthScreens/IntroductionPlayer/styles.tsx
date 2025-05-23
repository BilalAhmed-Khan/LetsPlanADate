import {StyleSheet} from 'react-native';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: vh * 2,
  },
  card: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: vh * 3,
    paddingHorizontal: vh * 2,
    borderRadius: 20,
    marginBottom: vh * 2.5,
  },
  iconContainer: {
    position: 'absolute',
    top: vh * 1.2,
    left: vh * 1.2,
    width: vh * 4.2,
    height: vh * 4.2,
    borderRadius: vh * 2.1,
    backgroundColor: 'rgba(255,255,255,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: {width: 0, height: 2},
  },
  icon: {
    width: vh * 2.5,
    height: vh * 2.5,
    resizeMode: 'contain',
  },
  image: {
    width: vh * 9,
    height: vh * 9,
    borderRadius: vh * 4.5,
    marginTop: vh * 2,
    marginBottom: vh * 1.5,
    resizeMode: 'cover',
  },
  label: {
    fontWeight: '600',
    fontSize: 15,
    textAlign: 'center',
    color: '#333',
  },
  buttoncontainer: {
    width: widthPixel(140),
    height: heightPixel(140),
    borderRadius: widthPixel(70),
    borderColor: colors.borderCircle,
    backgroundColor: colors.secondary,
    borderWidth: 2,
  },
  recorder: {
    width: widthPixel(37.95),
    height: heightPixel(63.26),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: vh * 5,
  },
  text: {
    color: colors.borderCircle,
  },
  buttoncontainer2: {
    width: widthPixel(332),
    height: heightPixel(102),
    borderRadius: widthPixel(17),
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
    width: '80%',
    height: heightPixel(54.98),
    resizeMode: 'contain',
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
});

export default styles;
