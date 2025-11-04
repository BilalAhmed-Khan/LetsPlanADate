import React, { useMemo, useEffect } from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, interpolateColor } from 'react-native-reanimated';
import { styles } from './styles';
import { colors } from '../../Utils/color';

interface IWaveformVisualizer {
  progress: number; // 0-1 (0 to 100%)
  isPlaying?: boolean;
  width?: number;
  height?: number;
  barColor?: string;
  barBackgroundColor?: string;
  style?: StyleProp<ViewStyle>;
}

// Individual bar component to avoid useAnimatedStyle in map
const WaveformBar: React.FC<{
  heightPercent: number;
  fillProgress: number;
  barColor: string;
  barBackgroundColor: string;
}> = ({ heightPercent, fillProgress, barColor, barBackgroundColor }) => {
  const progressShared = useSharedValue(fillProgress);

  useEffect(() => {
    progressShared.value = withTiming(fillProgress, { duration: 150 });
  }, [fillProgress, progressShared]);

  const animatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progressShared.value,
      [0, 1],
      [barBackgroundColor, barColor]
    );

    return {
      backgroundColor,
    };
  });

  return (
    <Animated.View
      style={[
        styles.bar,
        {
          height: `${heightPercent * 100}%`,
          minHeight: 8,
        },
        animatedStyle,
      ]}
    />
  );
};

const WaveformVisualizer: React.FC<IWaveformVisualizer> = ({
  progress,
  isPlaying = false,
  width,
  height,
  barColor = colors.lightBlue,
  barBackgroundColor = colors.lightBlue + '30',
  style,
}) => {
  // Generate waveform bar heights (20-30 bars)
  // Using a predefined pattern that looks like a waveform
  const barHeights = useMemo(() => {
    const heights = [
      0.35, 0.45, 0.65, 0.85, 0.95, 0.75, 0.55, 0.40, 0.60, 0.80,
      0.90, 0.70, 0.50, 0.35, 0.55, 0.75, 0.85, 0.65, 0.45, 0.30,
      0.50, 0.70, 0.90, 0.80, 0.60, 0.40, 0.55, 0.75, 0.85, 0.65,
    ];
    return heights;
  }, []);

  const totalBars = barHeights.length;
  const progressBars = progress * totalBars; // How many bars should be filled

  return (
    <View style={[styles.container, { width, height }, style]}>
      {barHeights.map((heightPercent, index) => {
        const isFilled = index < Math.floor(progressBars);
        const isPartiallyFilled = Math.floor(progressBars) === index && progressBars % 1 > 0;
        
        const fillProgress = isFilled
          ? 1
          : isPartiallyFilled
          ? progressBars % 1
          : 0;

        return (
          <WaveformBar
            key={index}
            heightPercent={heightPercent}
            fillProgress={fillProgress}
            barColor={barColor}
            barBackgroundColor={barBackgroundColor}
          />
        );
      })}
    </View>
  );
};

export default WaveformVisualizer;

