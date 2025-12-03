import {StyleSheet} from 'react-native';
import {heightPixel, widthPixel} from '../../Utils/helpers';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    width: '100%',
    paddingTop: heightPixel(20),
    paddingBottom: heightPixel(30),
    alignItems: 'stretch',
  },
  headerWrapper: {
    width: '100%',
    marginBottom: heightPixel(16),
  },
  gameContainer: {
    flex: 1,
    width: '100%',
    borderRadius: widthPixel(18),
    overflow: 'hidden',
    backgroundColor: '#000',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: {width: 0, height: 4},
    shadowRadius: 12,
    elevation: 8,
  },
  unityView: {
    flex: 1,
    width: '100%',
    backgroundColor: '#000',
  },
  unsupported: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: widthPixel(20),
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  unsupportedHeading: {
    textAlign: 'center',
    color: '#fff',
  },
  unsupportedText: {
    marginTop: heightPixel(6),
    textAlign: 'center',
    color: '#f5f5f5',
  },
  statusCard: {
    width: '100%',
    marginTop: heightPixel(18),
    paddingHorizontal: widthPixel(18),
    paddingVertical: heightPixel(14),
    borderRadius: widthPixel(16),
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  statusLabel: {
    color: '#9fd4ff',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusValue: {
    color: '#fff',
    marginTop: heightPixel(4),
  },
  statusInfo: {
    color: '#d9e8ff',
    marginTop: heightPixel(8),
  },
  statusMeta: {
    color: '#b7c4d6',
    marginTop: heightPixel(6),
  },
});
