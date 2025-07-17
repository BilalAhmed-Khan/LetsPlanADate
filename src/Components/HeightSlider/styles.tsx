import { StyleSheet } from 'react-native';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPixel(10),
    backgroundColor: colors.secondary,
    borderRadius: heightPixel(15),
    width: '100%',
    height: heightPixel(177),
    alignSelf: 'center',
    borderWidth: 3,
    borderColor: colors.primary,
    marginTop: heightPixel(10),
    justifyContent: 'center',
  },
  label: {
    marginBottom: heightPixel(10),
    color: colors.darkBlack,
  },
  sliderWrapper: {
    position: 'relative',
    alignItems: 'center',
  },
  bubble: {
    width: widthPixel(41.5),
    height: heightPixel(38.5),
    backgroundColor: '#5494DA',
    borderRadius: widthPixel(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vh * 1,
  },
  bubbleText: {
        color: colors.secondary,
    fontWeight: 'bold',
  },
  slider: {
    width: '100%',
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 4,
    marginTop: 5,
  },
  scaleText: {
    fontSize: 12,
    color: colors.gray,
  },
  tick: {
    width: 1.5,
    height: 10,
    backgroundColor: 'gray',
    marginBottom: 2,
  },
  minorTick: {
    height: 6,
    backgroundColor: '#bbb',
    // paddingHorizontal: widthPixel(10),
  },
  scaleLabel: {
    fontSize: 12,
    color: 'gray',
    marginTop: 2,
    // paddingHorizontal: widthPixel(10),
  },
});
