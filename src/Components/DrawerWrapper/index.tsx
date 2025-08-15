import { useDrawerProgress } from '@react-navigation/drawer'
import React, { FC } from 'react'
import { View } from 'react-native'
import Animated, { interpolate, interpolateColor, useAnimatedStyle } from 'react-native-reanimated';
import { colors } from '../../Utils/color';
import AppWrapper from '../Wrappers/Appwrapper';

interface IDrawerWrapper {
    children: React.ReactNode
}

const DrawerWrapper: FC<IDrawerWrapper> = ({ children }) => {

    const progress = useDrawerProgress();

    const animateStyle = useAnimatedStyle(() => {
        const borderWidth = interpolate(progress.value, [0, 1], [0, 1]);
        const borderRadius = interpolate(progress.value, [0, 1], [0, 16]);
        const borderColor = interpolateColor(
            progress.value,
            [0, 1],
            ['transparent', colors.primary]
        );
        return {

            transform: [
                // { scale: interpolate(progress.value, [0, 1], [1, 0.95]) },
                { rotate: interpolate(progress.value, [30, 0], [-180, 0]) + 'deg' },
                { translateY: interpolate(progress.value, [0, 1], [0, 10]) },
                { scale: interpolate(progress.value, [0, 1], [1, 0.9]) },
            ],
            left: interpolate(progress.value, [0, 1], [0, 18]),
            borderWidth,
            borderColor,
            borderRadius,
        }
    })

    return (
        <View style={{ flex: 1, backgroundColor: 'rgba(195, 232, 255, 1)' }}>
            <Animated.View style={[animateStyle, {
                flex: 1, overflow: 'hidden', borderWidth: 1, borderColor: colors.primary,
                // borderRadius: 10
            }]}>{children}</Animated.View>
        </View>
    )
}

export default DrawerWrapper;