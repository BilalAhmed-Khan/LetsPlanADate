import { StyleSheet } from 'react-native';
import { colors } from '../../Utils/color';
import { font, heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import { fonts } from '../../Assets/Fonts';

const styles = StyleSheet.create({
  triggerButton: {
    paddingHorizontal: vh * 3,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: vh * 4,
    backgroundColor: '#fff',
    width: widthPixel(340),
    height: heightPixel(53),
    marginLeft: vh * 3,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  triggerText: {
    color: colors.black,
    fontSize: 16,
    flexShrink: 1,
    height: '100%',
    textAlignVertical: 'center',
    fontFamily: fonts.JosefinSans.semibold,
  },
  dropdownIcon: {
    width: widthPixel(11),
    height: '100%',
    tintColor: '#000',
    marginLeft: widthPixel(10),
    marginTop: heightPixel(2),
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: vw * 80,
    borderRadius: vh,
    padding: vh * 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  itemContainer: {
    paddingVertical: vh * 1.5,
    paddingHorizontal: vw * 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemText: {
    fontSize: vh * 2,
    color: '#333',
  },
  labelText: {
    fontSize: 16,
    color: '#8A8A8F',
    fontWeight: '300',
    // marginLeft: vh * 2,
    textAlign: 'left',
  },

  title: {
    textAlign: 'left',
    alignSelf: 'flex-start',
    color: '#333333',
    marginBottom: vh * 0.5,
  },
  subheading: {
    textAlign: 'left',
    marginTop: vh,
    alignSelf: 'flex-start',
    marginBottom: vh * 2,
  },
  rememberText: {
    marginLeft: vw * 2,
    color: '#242E49',
    fontSize: 16,
  },
  assetStyle: {
    flexDirection: 'row',
    alignSelf: 'center',
    width: '70%',
    marginVertical: vh * 2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  forget: {
    color: colors.purple,
    textDecorationLine: 'underline',
    alignSelf: 'center',
    marginTop: vh * 5,
  },
  container: {
    marginTop: vh * 2,
    width: '100%',
    // backgroundColor:"red"
  },
  label: {
    fontSize: 14,
    color: colors.darkBlack,
    // marginTop: vh * 0.3,
    marginLeft: vh,
    // marginVertical: vh * 0.2,
    fontFamily: fonts.JosefinSans.bold,
    // marginLeft: vh * 4,
  },
  textinput: {
    height: heightPixel(60),
    alignItems: 'center',
    overflow: 'hidden',
    width: '100%',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: widthPixel(500),
    borderWidth: 1.5,
    borderColor: 'white',
    paddingLeft: vw * 5,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  textContainerStyle: {
    // backgroundColor: 'red',
    alignItems: 'center',
    borderTopRightRadius: heightPixel(25),
    borderBottomRightRadius: heightPixel(25),
    height: '100%',
    paddingHorizontal: vw * 2,
    justifyContent: 'center',
  },
  textInputStyle: {
    color: colors.black,
    fontSize: 14,
    fontFamily: fonts.JosefinSans.semibold,
    lineHeight: font(25),
    marginVertical: '2%',
    textAlignVertical: 'center',
    fontWeight: '400',
    verticalAlign: 'middle',
    height: '200%',
    paddingVertical: 1,
  },
  codeTextStyle: {
    color: colors.black,
    fontSize: 16,
    fontFamily: fonts.JosefinSans.semibold,
    fontWeight: '600',
    alignSelf: 'center',
  },
  required: {
    color: colors.orange,
    fontSize: vh * 1.8
  },
  labelcontainer: {
    flexDirection: 'row',
  },
  error: {
    color: colors.red,
    marginTop: vh * 1,
    marginLeft: vw * 9,
  },
});

export default styles;
