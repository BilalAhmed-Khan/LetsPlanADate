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
    // padding: vh * 1,
    paddingTop: vh * 2,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: vh * 3
    // paddingHorizontal: vw * 5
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
    marginLeft: vw * 5,
    width: '75%',
    // backgroundColor:'red'
    // color: colors.black,
    // textAlign: 'center',
    // marginTop: vh,
    // width: '90%',
    // alignSelf: 'center',
  },
  sub_text: {
    marginBottom: vh,
    lineHeight: 22,
    width: '70%',
  },

  optionsContainer: {
    marginHorizontal: vw * 4,
    marginTop: vh * 2
    // backgroundColor:'yellow'
  },
  lastContainer: {
    flexDirection:'row'

  },
  lasttextStyle: {
    color: colors.black,
  },
  switch: {
    transform: [{ scaleX: 1 }, { scaleY: 1 }], // change scale if you want bigger
  },

});
