import {
    DrawerContentScrollView,
} from '@react-navigation/drawer';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import DrawerItemList from './DrawerItemList';
import { DialogBox } from '../Popups/DialogBox';
import { images } from '../../Assets/Images';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import { navigate } from '../../Utils/navigation';
import AppWrapper from '../Wrappers/Appwrapper';
import useAppDispatch from '../../Hooks/useAppDispatch';
import { logOut } from '../../Redux/Slice/AuthSlice';
import { useLogoutMutation } from '../../Redux/Apis/Auth';

function CustomDrawer(props: any) {

    const dispatch = useAppDispatch()
    const [triggerLogout, { isLoading: isLoggingOut }] = useLogoutMutation();

    const [visible, setVisible] = useState(false)

    const handlePress = async () => {
        try {
            await triggerLogout(undefined).unwrap();
            setVisible(false);
            dispatch(logOut());
        } catch (error) {
            // Even if API call fails, logout locally
            setVisible(false);
            dispatch(logOut());
        }
    }

    return (
        <AppWrapper>
            <Animated.View style={styles.mainStyle}>
                <DialogBox onClose={() => setVisible(false)} visible={visible} heading='Are You Sure You Want To Logout?' button={[{ text: "Yes", onPress: handlePress, isLoading: isLoggingOut }, { text: "No", onPress: () => setVisible(false) }]} subheading={''} />
                <View style={styles.headerContainer}>
                    <Image source={images.icons.dante} style={styles.imageStyle} />
                </View>
                <DrawerContentScrollView  {...props} style={styles.scrollView}>
                    <DrawerItemList {...props} />
                </DrawerContentScrollView>
            </Animated.View>
        </AppWrapper>
    );
}

const styles = StyleSheet.create({
    mainStyle: {
        flex: 1,
        // backgroundColor:'red',
        width: '100%',
        // paddingRight: widthPixel(30),
    },
    headerContainer: {
        paddingTop: heightPixel(60),

    },
    imageStyle: {
        width: widthPixel(130),
        height: heightPixel(147),
        resizeMode: 'contain',
    },
    scrollView: {
        // flex: 1,
        // paddingHorizontal: widthPixel(20),
    },
})

export default CustomDrawer;