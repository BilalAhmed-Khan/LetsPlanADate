import React, { FC, memo } from 'react';
import {
  ActivityIndicator,
  Image,
  TouchableOpacity,
  View,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { styles } from './styles';
import { IButton } from '../../Interfaces';
import { colors } from '../../Utils/color';
import Row from '../Row';
import Text from '../Text';
import { images } from '../../Assets/Images';

const Button: FC<IButton> = ({
  text,
  onPress,
  style,
  weight = 'medium',
  secondary,
  isLoading,
  disabled,
  rightIcon,
  size = 16,
  textStyle,
}) => {
  const isDisabled = isLoading || disabled;
  
  return (
    <TouchableOpacity
      disabled={isDisabled}
      onPress={onPress}
      style={[
        styles.btnStyle,
        secondary && {
          backgroundColor: 'white',
          borderWidth: 1,
          borderColor: colors.orange,
        },
        isDisabled && { opacity: 0.5 },
        style,
      ]}>
      {isLoading ? (
        <ActivityIndicator size={'small'} color={'white'} />
      ) : (
        <Row align="center" justify="center">
          <Text
            weight={weight}
            size={size}
            style={[
              styles.textStyle,
              secondary && { color: colors.orange },
              textStyle,
            ]}>
            {text}
          </Text>
          {rightIcon !== undefined ? (
            rightIcon // Custom icon
          ) : (
            <Image
              source={images.icons.forward}
              style={[
                styles.icon_style,
                secondary && { tintColor: colors.orange },
              ]}
            />
          )}
        </Row>
      )}
    </TouchableOpacity>
  );
};

export default memo(Button);
