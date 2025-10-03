import {StyleSheet} from 'react-native';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trashButton: {
    width: heightPixel(31),
    height: heightPixel(31),
    borderRadius: heightPixel(31 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  trashIcon: {
    width: '60%',
    height: '60%',
    resizeMode: 'contain',
    tintColor: 'white',
  },
  infoview: {
    flex: 1,
    borderRadius: heightPixel(20),
    paddingVertical: heightPixel(12),
    paddingHorizontal: heightPixel(16),
  },
  time: {
    color: 'grey',
  },
  sliderContainer: {
    width: '60%',
  },
  playButton: {
    width: heightPixel(36),
    height: heightPixel(36),
    borderRadius: heightPixel(18),
    backgroundColor: colors.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: widthPixel(12),
  },
  playIcon: {
    width: heightPixel(16),
    height: heightPixel(16),
    resizeMode: 'contain',
    tintColor: 'white',
  },
  slider: {
    flex: 1,
    marginHorizontal: widthPixel(8),
  },
  timeContainer: {
    marginTop: heightPixel(4),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  activityWrapper: {
    width: heightPixel(31),
    height: heightPixel(31),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});
