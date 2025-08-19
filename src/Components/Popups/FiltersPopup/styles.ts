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
        // alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    dialogContainer: {
        width: vw * 85,
        height: '100%',
        backgroundColor: '#C3E8FF',
        borderRadius: vh * 3,
        // borderWidth: heightPixel(1.5),
        // borderColor: colors.orange,
        paddingLeft: vw * 3,
        paddingRight: vw * 4,
        paddingTop: vh * 5,

        // padding: vh * 1,

        // alignItems: "center",
        // justifyContent: "center"
    },
    headingContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'

    },

    icon_box_back: {
        height: heightPixel(44),
        width: heightPixel(44),
        borderRadius: heightPixel(22),
        alignItems: 'center',
        justifyContent: 'center',
        // marginHorizontal: widthPixel(16),
        borderWidth: 1,

        // backgroundColor: 'red',H
    },
    icon: {
        width: heightPixel(24),
        height: heightPixel(24),
        resizeMode: 'contain',

        // tintColor: colors.black,
    },
    heading: {

    },
    buttonsContainer: {
        width: vw * 70,
        height: vh * 6,
        backgroundColor: 'red',
        borderRadius: vw * 8,
        marginVertical: vh * 2,
        flexDirection: 'row'


    },

    firstbutton: {
        width: '50%',
        height: '100%',
        borderWidth: 1,
        borderTopLeftRadius: vw * 8,
        borderBottomLeftRadius: vw * 8,
        justifyContent: 'center',
        alignItems: 'center'

    },
    firstText: {
        // color: colors.orange,
    },
    secondbutton: {
        width: '50%',
        height: '100%',
        borderWidth: 1,
        borderTopRightRadius: vw * 8,
        borderBottomRightRadius: vw * 8,
        justifyContent: 'center',
        alignItems: 'center'

    },
    secondText: {
        // color: colors.orange,
    },
    buttonContainer: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderRadius: vw * 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '45%',
        height: vh * 5,
        flexDirection: 'row'


    },
    maleicon: {
        width: widthPixel(15),
        height: heightPixel(14.46),
        marginRight: vw * 2
    },
    femaleicon: {
        width: widthPixel(10.78),
        height: heightPixel(15),
        marginRight: vw * 2

    },
    nonbinaryicon: {
        width: widthPixel(14),
        height: heightPixel(19.75),
        marginRight: vw * 2

    },
    buttonsParentContainer:{
        flexDirection: 'row', 
        justifyContent: 'space-around' , 
        marginTop: vh * 2
    },
    secondContainer:{
        marginTop: vh * 1,
        paddingHorizontal: 16

    },
    genderlabel:{

    }


});
