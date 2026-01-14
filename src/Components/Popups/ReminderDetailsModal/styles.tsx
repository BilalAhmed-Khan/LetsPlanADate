import {StyleSheet} from 'react-native';
import {heightPixel, vh, vw, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';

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
    maxHeight: heightPixel(600),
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
    marginBottom: heightPixel(10),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  detailSection: {
    marginBottom: vh * 2,
    width: '100%',
  },
  label: {
    color: colors.black,
    textAlign: 'left',
    marginLeft: vw * 3,
    marginBottom: vh * 0.5,
    fontFamily: 'JosefinSans-Bold',
  },
  valueContainer: {
    backgroundColor: 'white',
    borderRadius: heightPixel(10),
    paddingVertical: heightPixel(12),
    paddingHorizontal: widthPixel(15),
    marginHorizontal: vw * 3,
    borderWidth: 1.5,
    borderColor: '#B5D9F6',
  },
  valueText: {
    color: colors.darkBlue,
    fontFamily: 'JosefinSans-Regular',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    width: widthPixel(16),
    height: heightPixel(16),
    resizeMode: 'contain',
    marginRight: widthPixel(8),
    tintColor: colors.darkBlue,
  },
  statusBadge: {
    paddingVertical: heightPixel(6),
    paddingHorizontal: widthPixel(12),
    borderRadius: heightPixel(15),
    alignSelf: 'flex-start',
  },
  statusCompleted: {
    backgroundColor: '#4CAF50',
  },
  statusPending: {
    backgroundColor: colors.orange,
  },
  statusText: {
    color: 'white',
  },
});
