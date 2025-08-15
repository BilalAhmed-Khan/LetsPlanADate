import { StyleSheet } from 'react-native';
import { heightPixel, vh, vw } from '../../../Utils/helpers';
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
    // height: vh * 47,
    backgroundColor: '#C3E8FF',
    borderRadius: vh * 3,
    borderWidth: heightPixel(1.5),
    borderColor: colors.orange,
    padding: vh * 1,
    alignItems: "center",
    justifyContent: "center"
  },
  crossContainer: {
    height: vh * 4,
    width: vh * 4,
    borderRadius: vh * 4,
    backgroundColor: colors.red,
    alignSelf: 'flex-end',
    margin: vh * 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textStyle: {
    color: colors.black,
    textAlign: 'center',
    marginTop: vh,
    width: '90%',
    alignSelf: 'center',
  },
  sub_text: {
    marginBottom: vh,
    lineHeight: heightPixel(25),
    width: '70%',
  },
});
