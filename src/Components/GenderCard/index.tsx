import React from 'react';
import {View, Image, TouchableOpacity, ViewStyle, Button} from 'react-native';
import styles from './styles';
import Text from '../Text';
import {images} from '../../Assets/Images';
import {colors} from '../../Utils/color';

type Gender = 'man' | 'woman' | 'nonbinary';

interface GenderOption {
  label: string;
  value: Gender;
  image: any;
  icon: any;
  color: string;
  borderColor: string;
  iconBackgroundColor: string;
}

const genderOptions: GenderOption[] = [
  {
    label: 'Man',
    value: 'man',
    image: images.icons.man,
    icon: images.icons.manarrow,
    color: '#D1E9FF',
    borderColor: '#22689E',
    iconBackgroundColor: '#22689E',
  },
  {
    label: 'Woman',
    value: 'woman',
    image: images.icons.woman,
    icon: images.icons.womanarrow,
    color: '#FFE2E5',
    borderColor: '#FF6757',
    iconBackgroundColor: '#FF6757',
  },
];

interface Props {
  selectedGender: Gender | null;
  onSelect: (gender: Gender) => void;
  iconContainerStyle?: ViewStyle;
}

const GenderCard = ({selectedGender, onSelect, iconContainerStyle}: Props) => {
  return (
    <View style={styles.container}>
      {genderOptions.map(option => {
        const isSelected = selectedGender === option.value;
        return (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.card,
              {
                backgroundColor: option.color,
                borderColor: isSelected ? option.borderColor : '#ccc',
                borderWidth: isSelected ? 2 : 1,
              },
            ]}
            onPress={() => onSelect(option.value)}>
            <View
              style={[
                styles.iconContainer,
                {
                  backgroundColor: option.iconBackgroundColor,
                },
                iconContainerStyle,
              ]}>
              <Image source={option.icon} style={styles.icon} />
            </View>
            <Image source={option.image} style={styles.image} />
            <TouchableOpacity
              onPress={() => onSelect(option.value)}
              style={[
                styles.labelButton,
                {
                  backgroundColor: isSelected
                    ? option.borderColor
                    : 'transparent',
                  borderColor: option.borderColor,
                  borderStyle: isSelected ? 'solid' : 'dotted',
                },
              ]}>
              <Text
                family="JosefinSans"
                weight="bold"
                style={[
                  styles.labelText,
                  {
                    color: isSelected ? '#fff' : option.borderColor,
                  },
                ]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default GenderCard;
