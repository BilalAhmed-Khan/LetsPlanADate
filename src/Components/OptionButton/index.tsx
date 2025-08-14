import React from 'react';
import { Image, TouchableOpacity, ViewStyle } from 'react-native';
import { styles } from './styles';
import { images } from '../../Assets/Images';
import { colors } from '../../Utils/color';

interface OptionButtonProps {
  check: boolean;
  setCheck: (value: boolean) => void;
  containerStyle?: ViewStyle;
  borderColor?: string;
}

export const OptionButton: React.FC<OptionButtonProps> = ({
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
        { borderColor: '#5494DA', borderWidth: 2 },
      ]}>
      {check && <Image source={images.icons.tick} style={styles.tickStyle} />}
    </TouchableOpacity>
  );
};
