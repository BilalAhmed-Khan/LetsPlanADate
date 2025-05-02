import React from 'react';
import {Image, TouchableOpacity} from 'react-native';
import {styles} from './styles';
import {images} from '../../Assets/Images';

interface ToggleButtonProps {
  check: boolean;
  setCheck: (value: boolean) => void;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
  check,
  setCheck,
}) => {
  return (
    <TouchableOpacity onPress={() => setCheck(!check)} style={styles.mainStyle}>
      {check && <Image source={images.icons.tick} style={styles.tickStyle} />}
    </TouchableOpacity>
  );
};
