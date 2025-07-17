import React from 'react';
import {
  Image,
  View,
  TouchableOpacity,
  GestureResponderEvent,
} from 'react-native';
import {styles} from './styles';
import Text from '../Text';

interface RelationshipCardProps {
  source: any;
  containerBgColor?: string;
  text?: string;
  conatainerBorder?: string;
  pictureBorder?: string;
  imageBackColor?: string;
  onPress?: (event: GestureResponderEvent) => void;
}

const RelationshipCard: React.FC<RelationshipCardProps> = ({
  source,
  containerBgColor,
  text,
  conatainerBorder,
  imageBackColor,
  pictureBorder,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: containerBgColor,
          borderColor: conatainerBorder,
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
