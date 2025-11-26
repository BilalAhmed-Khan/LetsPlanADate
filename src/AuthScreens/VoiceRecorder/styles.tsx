import { StyleSheet } from 'react-native';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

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
    shadowOffset: { width: 0, height: 2 },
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
    width: vh * 18,
    height: vh * 18,
    borderRadius: vh * 9,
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
    color: colors.red,
    marginTop: heightPixel(10),
    marginBottom: heightPixel(15)
  },
  buttoncontainer2: {
    width: '100%',
    borderRadius: widthPixel(10),
    borderColor: colors.borderCircle,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    marginTop: vh,
  },
  timestampRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: vh * 2,
    marginBottom: vh * 1,
  },
  recordText: {
    color: colors.borderCircle,
  },
  skip_button: {
    paddingHorizontal: widthPixel(16),
    paddingVertical: heightPixel(8),
    marginRight: widthPixel(16),
    borderRadius: heightPixel(20),
  },
  skip_text: {
    color: '#413EC1',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});

export default styles;
