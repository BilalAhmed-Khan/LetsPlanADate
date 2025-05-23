import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import Text from '../Text';

interface CommonRadioButton {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}

const CommonRadioButton = ({
  options,
  selected,
  onSelect,
}: CommonRadioButton) => {
  return (
    <View>
      {options.map(option => (
        <TouchableOpacity
          key={option}
          onPress={() => onSelect(option)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 4,
          }}>
          <View
            style={{
              height: heightPixel(17.29),
              width: widthPixel(17.29),
              borderRadius: widthPixel(8.645),
              borderWidth: 2,
              borderColor: '#5494DA',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: vh * 2,
            }}>
            {selected === option && (
              <View
                style={{
                  height: 10,
                  width: 10,
                  borderRadius: 5,
                  backgroundColor: '#007AFF',
                }}
              />
            )}
          </View>
          <Text family="PlusJakartaSans" size={12}>
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default CommonRadioButton;
