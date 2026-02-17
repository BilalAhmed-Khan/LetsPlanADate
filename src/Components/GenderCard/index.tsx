import React from 'react';
import { View, Image, TouchableOpacity, ViewStyle } from 'react-native';
import styles from './styles';
import Text from '../Text';
import { images } from '../../Assets/Images';
import { ToggleButton } from '../ToggleButton';
import { useTranslation } from 'react-i18next';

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
  {
    label: 'Non Binary',
    value: 'nonbinary',
    image: images.icons.binaryman,
    icon: images.icons.nonbinary,
    color: '#F4E4FF',
    borderColor: '#BB53FF',
    iconBackgroundColor: '#BB53FF',
  },
];

interface Props {
  selectedGender: Gender | null;
  onSelect: (gender: Gender) => void;
  iconContainerStyle?: ViewStyle;
  showCheckboxWhenSelected?: boolean;
  useCheckboxOnly?: boolean;
}

const GenderCard = ({
  selectedGender,
  onSelect,
  iconContainerStyle,
  showCheckboxWhenSelected = false,
  useCheckboxOnly = false,
}: Props) => {
  const { t } = useTranslation('onboarding');

  const getLabel = (value: Gender): string => {
    switch (value) {
      case 'man':
        return t('gender.man');
      case 'woman':
        return t('gender.woman');
      case 'nonbinary':
        return t('gender.nonBinary');
      default:
        return '';
    }
  };

  return (
    <View>
      {/* Top row: Man and Woman */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 24 }}>
        {genderOptions.slice(0, 2).map((option, idx) => {
          console.log(option.value === "nonbinary");

          const isSelected = option.value === "nonbinary" && [
            'gender-fluid',
            'non-binary-men',
            'non-binary-woman',
            'pansexual'
          ].includes(selectedGender || '') ? true : selectedGender === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.card,
                {
                  backgroundColor: option.color,
                  borderColor: isSelected ? option.borderColor : '#ccc',
                  borderWidth: isSelected ? 2 : 1,
                  marginRight: idx === 0 ? 16 : 0, // space between the two cards
                },
              ]}
              onPress={() => onSelect(option.value)}
              activeOpacity={0.8}>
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
              {useCheckboxOnly ? (
                showCheckboxWhenSelected && (
                  <View
                    style={{
                      marginTop: 10,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <ToggleButton
                      check={isSelected}
                      setCheck={() => onSelect(option.value)}
                      borderColor={option.borderColor}
                      containerStyle={{ marginRight: 8 }}
                    />
                    <Text
                      style={[
                        styles.labelText,
                        {
                          color: isSelected ? option.borderColor : '#000',
                        },
                      ]}>
                      {getLabel(option.value)}
                    </Text>
                  </View>
                )
              ) : (
                <View
                  style={[
                    styles.labelButton,
                    {
                      backgroundColor: isSelected
                        ? option.borderColor
                        : 'transparent',
                      borderColor: option.borderColor,
                      borderStyle: isSelected ? 'solid' : 'dotted',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}>
                  {showCheckboxWhenSelected && (
                    <ToggleButton
                      check={isSelected}
                      setCheck={() => onSelect(option.value)}
                      borderColor={option.borderColor}
                      containerStyle={{ marginRight: 8 }}
                    />
                  )}
                  <Text
                    style={[
                      styles.labelText,
                      {
                        color: isSelected ? '#fff' : option.borderColor,
                      },
                    ]}>
                    {getLabel(option.value)}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      {/* Bottom row: Non Binary centered */}
      <View style={{ alignItems: 'center', marginBottom: 24 }}>
        {(() => {
          const option = genderOptions[2];
          const isSelected = option.value === "nonbinary" && [
            'gender-fluid',
            'non-binary-men',
            'non-binary-woman',
            'pansexual'
          ].includes(selectedGender || '') ? true : selectedGender === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.card,
                {
                  backgroundColor: option.color,
                  borderColor: isSelected ? option.borderColor : '#ccc',
                  borderWidth: isSelected ? 2 : 1,
                  // No custom width, use styles.card width
                },
              ]}
              onPress={() => onSelect(option.value)}
              activeOpacity={0.8}>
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
              {useCheckboxOnly ? (
                showCheckboxWhenSelected && (
                  <View
                    style={{
                      marginTop: 10,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <ToggleButton
                      check={isSelected}
                      setCheck={() => onSelect(option.value)}
                      borderColor={option.borderColor}
                      containerStyle={{ marginRight: 8 }}
                    />
                    <Text
                      style={[
                        styles.labelText,
                        {
                          color: isSelected ? option.borderColor : '#000',
                        },
                      ]}>
                    {getLabel(option.value)}
                    </Text>
                  </View>
                )
              ) : (
                <View
                  style={[
                    styles.labelButton,
                    {
                      backgroundColor: isSelected
                        ? option.borderColor
                        : 'transparent',
                      borderColor: option.borderColor,
                      borderStyle: isSelected ? 'solid' : 'dotted',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    },
                  ]}>
                  {showCheckboxWhenSelected && (
                    <ToggleButton
                      check={isSelected}
                      setCheck={() => onSelect(option.value)}
                      borderColor={option.borderColor}
                      containerStyle={{ marginRight: 8 }}
                    />
                  )}
                  <Text
                    style={[
                      styles.labelText,
                      {
                        color: isSelected ? '#fff' : option.borderColor,
                      },
                    ]}>
                    {getLabel(option.value)}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })()}
      </View>
    </View>
  );
};

export default GenderCard;
