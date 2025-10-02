import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { styles } from './styles';

interface OptionButtonProps {
  check: boolean;
  setCheck: (value: boolean) => void;
  containerStyle?: ViewStyle;
}

export const OptionButton: React.FC<OptionButtonProps> = ({
  check,
  setCheck,
  containerStyle,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => setCheck(!check)}
      style={[
        styles.mainStyle,
        containerStyle,
        { borderColor: '#5494DA', borderWidth: 2 },
      ]}>
      {check && <View style={styles.tickStyle} />}
    </TouchableOpacity>
  );
};
