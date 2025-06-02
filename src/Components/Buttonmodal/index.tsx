import React, {ElementType, FC, memo} from 'react';
import {ActivityIndicator, Image, TouchableOpacity, View} from 'react-native';
import {styles} from './styles';
import {IButton} from '../../Interfaces';
import {colors} from '../../Utils/color';
import Row from '../Row';
import Text from '../Text';
import {images} from '../../Assets/Images';

const Button: FC<IButton> = ({
  text,
  onPress,
  style,
  weight = 'medium',
  secondary,
  isLoading,
  disabled,
  rightIcon = true,
  size = 16,
}) => {
  return (
    <TouchableOpacity
      disabled={isLoading || disabled}
      onPress={onPress}
      style={[
        styles.btnStyle,
        secondary && {
          backgroundColor: 'white',
          borderWidth: 1,
          borderColor: colors.orange,
          width: '40%',
        },
        style,
      ]}>
      {isLoading ? (
        <ActivityIndicator size={'small'} color={'white'} />
      ) : (
        <Row>
          <Text
            weight={weight}
            size={size}
            style={[styles.textStyle, secondary && {color: colors.orange}]}>
            {text}
          </Text>
        </Row>
      )}
    </TouchableOpacity>
  );
};

export default memo(Button);
