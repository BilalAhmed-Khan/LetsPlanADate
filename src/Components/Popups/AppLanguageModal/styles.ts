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
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  title: {
    marginBottom: vh * 2,
  },
  optionsContainer: {
    width: '100%',
    marginBottom: vh * 2,
  },
  optionRow: {
    paddingVertical: heightPixel(14),
    paddingHorizontal: widthPixel(8),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.08)',
    width: '100%',
  },
});
