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
    // Make sure this overlay always sits on top when rendered within another modal
    zIndex: 9999,
    elevation: 9999,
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
    // alignSelf: 'flex-end',
    marginRight: vh * 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  firstContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // backgroundColor:'red',
    width: '100%'

  },
  textStyle: {
    flex: 1,
    paddingRight: vw * 2,
  },
  sub_text: {
    marginBottom: vh,
    lineHeight: 22,
    width: '70%',
  },

  optionsContainer: {
    width: '100%',
    marginTop: vh * 3,
  },
  lastContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: vh * 3,
    width: '100%',
  },
  lasttextStyle: {
    color: colors.black,
    marginLeft: vw * 2,
    flex: 1,
  },
  switch: {
    transform: [{ scaleX: 1 }, { scaleY: 1 }], // change scale if you want bigger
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
