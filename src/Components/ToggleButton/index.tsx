import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { styles } from './styles';

interface ToggleButtonProps {
  check: boolean;
  setCheck: (value: boolean) => void;
  containerStyle?: ViewStyle;
  borderColor?: string;
  disabled?: boolean;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
  check,
  setCheck,
  containerStyle,
  borderColor = '#000',
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled}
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
