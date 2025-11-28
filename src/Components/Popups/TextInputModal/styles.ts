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
    width: vw * 85,
    maxHeight: '90%',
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
  },
  textStyle: {
    flex: 1,
    paddingRight: vw * 2,
  },
  inputContainer: {
    width: '100%',
    marginTop: vh * 3,
  },
  inputFieldContainer: {
    width: '100%',
    marginBottom: 0,
  },
  textarea: {
    minHeight: vh * 15,
    borderRadius: vh * 2,
    borderWidth: 1.5,
    borderColor: '#B5D9F6',
    backgroundColor: 'white',
    paddingHorizontal: vw * 3,
    paddingTop: vh * 1.5,
  },
  textareaText: {
    fontSize: 16,
    color: colors.darkBlue,
    fontFamily: 'JosefinSans-Regular',
  },
  buttonContainer: {
    width: '100%',
    marginTop: vh * 3,
    alignItems: 'center',
  },
  doneButton: {
    width: '60%',
    height: heightPixel(50),
  },
});

