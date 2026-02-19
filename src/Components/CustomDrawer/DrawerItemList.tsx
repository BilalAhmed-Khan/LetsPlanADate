import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useTranslation } from "react-i18next";
import { colors } from "../../Utils/color";
import { heightPixel, widthPixel } from "../../Utils/helpers";
import Text from "../Text";
import { useState } from "react";
import { DialogBox } from "../Popups/DialogBox";
import useAppDispatch from "../../Hooks/useAppDispatch";
import { logOut } from "../../Redux/Slice/AuthSlice";
import { useLogoutMutation } from "../../Redux/Apis/Auth";

const DrawerItem = ({ label, onPress, isFocused }: any) => {

    return (
        <TouchableOpacity
            onPress={onPress}
            accessibilityRole="button"
            style={[styles.drawerItem, isFocused && styles.activeItem]}
        >
            <View style={[styles.dot, isFocused && styles.activeDot]}></View>
            <Text
                size={14}
                weight={isFocused ? "semibold" : "semibold"}
                family="PlusJakartaSans"
                style={[styles.itemText, isFocused && styles.activeText]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    )
}

const DrawerItemList = ({ opacity, state, descriptors, navigation }: any) => {
    const { t } = useTranslation("profile");
    const dispatch = useAppDispatch();
    const [triggerLogout, { isLoading: isLoggingOut }] = useLogoutMutation();
    const [visible, setVisible] = useState(false);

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
        <View style={styles.container}>
            {state.routes.map((route: any, index: number) => {
                const isFocused = state.index === index;
                const { options } = descriptors[route.key];

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                    })
                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                }

                return (
                    <DrawerItem key={index}
                        index={index}
                        label={options.titleKey ? t(`common:${options.titleKey}`) : options.title}
                        onPress={onPress}
                        isFocused={isFocused}
                        styles={styles}
                        opacity={opacity}
                        Icon={options.drawerIcon}
                    />
                )
            })}
            <TouchableOpacity
                onPress={() => setVisible(true)}
                accessibilityRole="button"
                activeOpacity={0.8}
                style={[styles.drawerItem, styles.logoutItem]}
            >
                <View style={[styles.dot, styles.logoutDot]}></View>
                <Text
                    size={14}
                    weight="semibold"
                    family="PlusJakartaSans"
                    style={styles.logoutText}
                    numberOfLines={1}
                >
                    {t("settings.cards.logout")}
                </Text>
            </TouchableOpacity>
            <DialogBox
                onClose={() => setVisible(false)}
                visible={visible}
                heading={t("settings.logout.confirm.heading")}
                subheading={t("settings.logout.confirm.subheading")}
                status="warning"
                button={[
                    { text: t("settings.logout.confirm.yes"), onPress: handlePress, isLoading: isLoggingOut },
                    { text: t("settings.logout.confirm.no"), onPress: () => setVisible(false) },
                ]}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingTop: heightPixel(10),
        // paddingRight: widthPixel(30),
    },
    drawerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: "100%",
        paddingVertical: heightPixel(12),
        paddingHorizontal: widthPixel(5),
        marginBottom: heightPixel(8),
        borderRadius: heightPixel(8),
    },
    activeItem: {
        backgroundColor: colors.primary,
    },
    dot: {
        width: heightPixel(8),
        height: heightPixel(8),
        borderRadius: heightPixel(4),
        backgroundColor: colors.orange,
        marginRight: widthPixel(9),
    },
    activeDot: {
        backgroundColor: colors.black,
    },
    logoutDot: {
        backgroundColor: colors.orange,
    },
    itemText: {
        color: colors.darkBlack,
        flex: 1,
    },
    activeText: {
        color: colors.darkBlack,
    },
    logoutItem: {
        // marginTop: heightPixel(20),
        // borderTopWidth: 1,
        borderTopColor: colors.lightGray,
        // paddingTop: heightPixel(20),
    },
    logoutText: {
        color: colors.black,
    },
})

export default DrawerItemList;