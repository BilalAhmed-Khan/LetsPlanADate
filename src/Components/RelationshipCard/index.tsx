import React from 'react';
import {
  Image,
  View,
  TouchableOpacity,
  GestureResponderEvent,
} from 'react-native';
import { styles } from './styles';
import Text from '../Text';
import { colors } from '../../Utils/color';

interface RelationshipCardProps {
  source: any;
  containerBgColor?: string;
  text?: string;
  conatainerBorder?: string;
  pictureBorder?: string;
  imageBackColor?: string;
  onPress?: (event: GestureResponderEvent) => void;
  selected?: boolean;
}

const RelationshipCard: React.FC<RelationshipCardProps> = ({
  source,
  containerBgColor,
  text,
  conatainerBorder,
  imageBackColor,
  pictureBorder,
  onPress,
  selected,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.container,
        {
          // backgroundColor: containerBgColor,
          // borderColor: conatainerBorder,
          backgroundColor: containerBgColor,
          borderColor: selected ? colors.purple : conatainerBorder, // bold border when selected
          borderWidth: selected ? 2 : 1,
        },
      ]}>
      <Image
        source={source}
        style={[
          styles.image,
          {
            backgroundColor: imageBackColor,
            borderColor: pictureBorder,
            borderWidth: 1,
          },
        ]}
      />
      <Text
        family="PlusJakartaSans"
        weight="semibold"
        size={14}
        style={styles.text}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export default RelationshipCard;
