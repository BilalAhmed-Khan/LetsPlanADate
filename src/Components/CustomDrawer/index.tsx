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

function CustomDrawer(props: any) {

    const [visible, setVisible] = useState(false)

    const handlePress = () => {
        setVisible(false)
        navigate("AuthNavigation", { screen: "Login" })
    }

    return (
        <Animated.View style={styles.mainStyle}>
            <DialogBox onClose={() => setVisible(false)} visible={visible} heading='Are You Sure You Want To Logout?' button={[{ text: "Yes", onPress: handlePress }, { text: "No", onPress: () => setVisible(false) }]} subheading={''} />
            <View style={styles.headerContainer}>
                <Image source={images.icons.dante} style={styles.imageStyle} />
            </View>
            <DrawerContentScrollView {...props} style={styles.scrollView}>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    mainStyle: {
        flex: 1,
        backgroundColor: colors.secondary,
    },
    headerContainer: {
        paddingTop: heightPixel(60),
        paddingBottom: heightPixel(20),
        paddingHorizontal: widthPixel(20),
        borderBottomWidth: 1,
        borderBottomColor: colors.lightGray,
    },
    imageStyle: {
        width: widthPixel(120),
        height: heightPixel(60),
        resizeMode: 'contain',
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: widthPixel(20),
    },
})

export default CustomDrawer;