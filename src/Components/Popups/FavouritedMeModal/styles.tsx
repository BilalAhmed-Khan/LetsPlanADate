import { StyleSheet } from 'react-native';
import { heightPixel, vh, widthPixel } from '../../../Utils/helpers';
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
    width: widthPixel(339),
    height: heightPixel(600),
    backgroundColor: '#C3E8FF',
    borderRadius: heightPixel(20),
    borderWidth: heightPixel(1.5),
    borderColor: colors.orange,
    padding: vh * 1,
  },
  crossContainer: {
    height: heightPixel(25),
    width: widthPixel(25),
    borderRadius: heightPixel(25 / 2),
    backgroundColor: colors.red,
    alignSelf: 'flex-end',
    margin: vh * 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.black,
    textAlign: 'center',
    marginTop: heightPixel(10),
    marginBottom: heightPixel(20),
  },
  contentContainer: {
    height: heightPixel(450),
  },
  listContent: {
    gap: heightPixel(12),
    paddingBottom: heightPixel(20),
  },
  loadingContainer: {
    marginTop: heightPixel(40),
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: heightPixel(200),
  },
  emptyContainer: {
    marginTop: heightPixel(40),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: widthPixel(16),
  },
  emptyText: {
    color: colors.gray,
    textAlign: 'center',
  },
});
