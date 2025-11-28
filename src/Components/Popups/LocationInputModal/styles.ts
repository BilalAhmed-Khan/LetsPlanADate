import { StyleSheet } from 'react-native';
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
  dropdownStyle: {
    width: '100%',
    height: heightPixel(60),
    marginBottom: vh * 1.5,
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

