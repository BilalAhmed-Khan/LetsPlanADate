import React from 'react';
import {
  Image,
  View,
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
  ImageStyle,
  TouchableOpacity,
} from 'react-native';
import styles from './styles';

interface ColorButtonProps {
  source: ImageSourcePropType;
  container?: StyleProp<ViewStyle>;
  icon?: StyleProp<ImageStyle>;
  onPress?: () => void;
}

const ColorButton: React.FC<ColorButtonProps> = ({
  source,
  container,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.main}>
        <View style={[styles.container, container]}>
          <Image source={source} style={[styles.icon, icon]} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ColorButton;
