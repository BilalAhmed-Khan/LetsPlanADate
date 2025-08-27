import React from 'react';
import { Image, TouchableOpacity, View, ViewStyle } from 'react-native';
import { styles } from './styles';
import { images } from '../../Assets/Images';

interface ToggleButtonProps {
  check: boolean;
  setCheck: (value: boolean) => void;
  containerStyle?: ViewStyle;
  borderColor?: string;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
  check,
  setCheck,
  containerStyle,
  borderColor = '#000',
}) => {
  return (
    <TouchableOpacity
      onPress={() => setCheck(!check)}
      style={[
        styles.mainStyle,
        containerStyle,
        { borderColor: borderColor, borderWidth: 2 },
      ]}>
      {check && <View style={styles.tickStyle} />}
    </TouchableOpacity>
  );
};
