import { Platform, StyleSheet } from 'react-native';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import { colors } from '../../../Utils/color';

export const styles = StyleSheet.create({
  absoluteStyle: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dialogContainer: {
    width: vw * 90,
    maxHeight: '85%',
    backgroundColor: '#C3E8FF',
    borderRadius: vh * 3,
    borderWidth: heightPixel(1.5),
    borderColor: colors.orange,
    paddingTop: vh * 3,
    paddingHorizontal: vw * 4,
    paddingBottom: vh * 3,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  crossContainer: {
    height: vh * 4,
    width: vh * 4,
    borderRadius: vh * 4,
    backgroundColor: colors.red,
    marginRight: vh * 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  firstContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: vh * 2,
  },
  mapContainer: {
    width: '100%',
    height: heightPixel(180),
    borderRadius: heightPixel(8),
    overflow: 'hidden',
    marginBottom: vh * 2,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  placesInputStyle: {
    width: '100%',
    height: heightPixel(48),
    borderColor: '#C2CEEE',
    borderWidth: 3,
    borderRadius: 30,
  },
  textStyle: {
    flex: 1,
    paddingRight: vw * 2,
  },
  scrollContainer: {
    width: '100%',
    maxHeight: vh * 50,
  },
  scrollContent: {
    paddingBottom: vh * 2,
  },
  inputFieldContainer: {
    width: '100%',
    marginBottom: vh * 1.5,
  },
  addressAutocompleteWrapper: {
    zIndex: 10000,
    elevation: 10000,
  },
  dropdownStyle: {
    width: '100%',
    height: heightPixel(60),
    marginBottom: vh * 1.5,
    marginLeft: Platform.OS === 'ios' ? 2 : vh * 0,
  },
  buttonContainer: {
    width: '100%',
    marginTop: vh * 2,
    alignItems: 'center',
  },
  doneButton: {
    width: '60%',
    height: heightPixel(50),
  },
});

