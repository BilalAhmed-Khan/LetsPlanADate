import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { widthPixel } from '../../Utils/helpers';
import { OptionButton } from '../OptionButton';
import Text from '../Text';
import Row from '../Row';
import { useTranslation } from 'react-i18next';

/** Converts filter option label to i18n key (e.g. "Non drinker" -> "non_drinker") */
function optionToKey(option: string): string {
  return option
    .replace(/&/g, 'and')
    .replace(/'/g, '')
    .replace(/\s*,\s*/g, ' ')
    .replace(/\s+/g, '_')
    .replace(/\//g, '_')
    .replace(/\?/g, '')
    .toLowerCase();
}

interface OptionsSelectionFilterProps {
  title?: string;
  data: string[];
  onChange: (selected: string | string[] | null) => void;
  containerStyle?: object;
  id?: string;
  length?: number;
  multiSelect?: boolean;
  initialValue?: string | string[] | null;
}

export const OptionsSelectionFilter: React.FC<OptionsSelectionFilterProps> = ({
  data,
  onChange,
  containerStyle,
  id,
  multiSelect = false,
  initialValue,
}) => {
  const { t } = useTranslation(['onboarding', 'profile']);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, boolean>>({});

  // Initialize with initialValue when it changes (e.g., when popup opens)
  useEffect(() => {
    if (multiSelect) {
      // Reset single-select state when switching to multi-select
      setSelectedOption(null);
      if (Array.isArray(initialValue) && initialValue.length > 0) {
        const initialOptions: Record<string, boolean> = {};
        initialValue.forEach(option => {
          initialOptions[option] = true;
        });
        setSelectedOptions(initialOptions);
      } else {
        setSelectedOptions({});
      }
    } else {
      // Reset multi-select state when switching to single-select
      setSelectedOptions({});
      setSelectedOption(initialValue && !Array.isArray(initialValue) ? initialValue : null);
    }
  }, [initialValue, multiSelect]);

  const handleSelect = (option: string): void => {
    if (multiSelect) {
      const updated = {
        ...selectedOptions,
        [option]: !selectedOptions[option],
      };
      setSelectedOptions(updated);
      const selectedArray = Object.keys(updated).filter(key => updated[key]);
      onChange(selectedArray.length > 0 ? selectedArray : null);
    } else {
      const newValue = option === selectedOption ? null : option; // allow deselect if same
      setSelectedOption(newValue);
      onChange(newValue);
    }
  };

  const isVerticalLayout = multiSelect;

  const getTranslatedOption = (option: string): string => {
    // Gender preference options (onboarding)
    switch (option) {
      case 'Gender fluid':
        return t('onboarding:genderPreference.genderFluid');
      case 'Non binary men':
        return t('onboarding:genderPreference.nonBinaryMen');
      case 'Non binary women':
        return t('onboarding:genderPreference.nonBinaryWomen');
      case 'Pansexual':
        return t('onboarding:genderPreference.pansexual');
      default:
        break;
    }
    // Filter options (profile.filters.options)
    const key = optionToKey(option);
    const fullKey = 'profile:filters.options.' + key;
    const translated = t(fullKey, { defaultValue: option });
    return translated !== fullKey ? translated : option;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={[styles.optionList, isVerticalLayout && styles.optionListVertical]}>
        {data.map((option: string) => {
          const isChecked = multiSelect 
            ? selectedOptions[option] || false
            : selectedOption === option;
          
          return (
            <TouchableOpacity 
              key={option} 
              style={[styles.optionItem, isVerticalLayout && styles.optionItemVertical]}
              onPress={() => handleSelect(option)}
              activeOpacity={0.7}>
              <OptionButton
                check={isChecked}
                setCheck={() => handleSelect(option)}
              />
              <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
                <Text
                  size={14}
                  family="PlusJakartaSans"
                  style={styles.optionText}>
                  {getTranslatedOption(option)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingBottom: widthPixel(13),
    paddingHorizontal: widthPixel(13),
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#5494DA',
    borderRadius: widthPixel(20),
  },
  optionList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionListVertical: {
    flexDirection: 'column',
    flexWrap: 'nowrap',
  },
  optionItem: {
    width: '44.5%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: widthPixel(5),
  },
  optionItemVertical: {
    width: '100%',
    marginBottom: widthPixel(15),
  },
  optionText: {
    marginLeft: widthPixel(8),
    flex: 1,
  },
});
