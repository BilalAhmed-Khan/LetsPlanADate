import {StyleSheet} from 'react-native';
import {heightPixel, widthPixel, vh, vw} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';

export const styles = StyleSheet.create({
  absoluteStyle: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: widthPixel(50),
    borderTopRightRadius: widthPixel(50),
    paddingTop: heightPixel(25),
    paddingBottom: heightPixel(30),
    paddingHorizontal: widthPixel(20),
    width: '100%',
    overflow: 'hidden',
    minHeight: heightPixel(400),
  },
  contentContainer: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: heightPixel(25),
  },
  backButton: {
    width: widthPixel(36),
    height: widthPixel(36),
    borderRadius: widthPixel(18),
    borderColor: colors.black,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: widthPixel(12),
  },
  backIcon: {
    width: widthPixel(20),
    height: widthPixel(20),
  },
  headerTitle: {
    color: colors.black,
    fontSize: heightPixel(18),
  },
  filterSection: {
    marginBottom: heightPixel(20),
  },
  label: {
    color: colors.black,
    fontSize: heightPixel(16),
    marginTop: 0,
  },
  dropdown: {
    width: '100%',
    height: heightPixel(48),
    backgroundColor: colors.secondary,
    borderRadius: widthPixel(8),
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginLeft: 0,
    alignSelf: 'stretch',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: widthPixel(12),
    paddingBottom: heightPixel(10),
  },
  applyButton: {
    flex: 1,
    backgroundColor: colors.orange,
    borderRadius: widthPixel(28),
    height: heightPixel(48),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  applyButtonText: {
    color: colors.secondary,
    fontSize: heightPixel(16),
  },
  clearButton: {
    flex: 1,
    backgroundColor: colors.secondary,
    borderRadius: widthPixel(28),
    height: heightPixel(48),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.orange,
  },
  clearButtonText: {
    color: colors.orange,
    fontSize: heightPixel(16),
  },
});

