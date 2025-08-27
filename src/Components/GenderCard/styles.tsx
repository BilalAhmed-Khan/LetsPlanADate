import { StyleSheet } from 'react-native';
import { vh, vw, widthPixel, heightPixel } from '../../Utils/helpers';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: vh * 2,
  },
  card: {
    width: widthPixel(160),
    // height: heightPixel(200),
    borderRadius: heightPixel(20),
    paddingVertical: vh * 2,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  iconContainer: {
    position: 'absolute',
    top: vh * 1.5,
    left: vh * 2,
    width: widthPixel(51),
    height: heightPixel(51),
    borderRadius: widthPixel(25),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  icon: {
    width: widthPixel(32),
    height: heightPixel(32),
    resizeMode: 'contain',
  },
  image: {
    width: widthPixel(98),
    height: heightPixel(98),
    borderRadius: vh * 5,
    marginTop: vh * 3,
    marginBottom: vh,
    resizeMode: 'contain',
  },
  label: {
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
    color: '#333',
  },
  button: {
    borderRadius: vh * 5,
  },
  labelButton: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: 'center',
    width: vh * 17,
  },

  labelText: {
    fontSize: 16,
    textAlign: 'center',
  },
  checkboxContainer: {
    position: 'absolute',
    bottom: 12,
    left: 12,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
  },
});

export default styles;
