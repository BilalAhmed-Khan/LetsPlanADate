import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { widthPixel } from '../../Utils/helpers';
import { OptionButton } from '../OptionButton';
import Text from '../Text';
import Row from '../Row';

interface HabitsSelectionProps {
  title?: string;
  data: string[];
  onChange: (selected: string | null | Record<string, boolean>) => void;
  containerStyle?: object;
  id?: string;
  optionListStyle?: object;
  optionItemStyle?: object;
  multi?: boolean; // ✅ add this
}

export const HabitsSelection: React.FC<HabitsSelectionProps> = ({
  title,
  data,
  onChange,
  containerStyle,
  id,
  optionListStyle,
  optionItemStyle,
  multi = false, // default is single
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, boolean>>({});

  const handleSelect = (option: string): void => {
    if (multi) {
      // ✅ multi-select toggle
      const updated = {
        ...selectedOptions,
        [option]: !selectedOptions[option],
      };
      setSelectedOptions(updated);
      onChange(updated);
    } else {
      // ✅ single-select (toggle off if clicked again)
      const newValue = option === selectedOption ? null : option;
      setSelectedOption(newValue);
      onChange(newValue);
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {title && (
        <Text
          size={20}
          family="JosefinSans"
          weight="semibold"
          style={styles.title}>
          {title}
        </Text>
      )}
      <View style={[styles.optionList, optionListStyle]}>
        {data.map((option: string, index: number) => {
          const isChecked = multi
            ? selectedOptions[option] || false
            : selectedOption === option;

          return (
            <View key={option} style={[styles.optionItem, optionItemStyle]}>
              <OptionButton
                check={isChecked}
                setCheck={() => handleSelect(option)}
              />
              <Row>
                <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
                  {id && (
                    <Text
                      size={14}
                      family="PlusJakartaSans"
                      style={styles.optionText}>
                      {index + 1}.{option}.
                    </Text>
                  )}
                  <Text
                    size={14}
                    family="PlusJakartaSans"
                    style={[styles.optionText, { flexShrink: 1 }]}>
                    {option}
                  </Text>
                </View>
              </Row>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: widthPixel(13),
    paddingHorizontal: widthPixel(13),
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#5494DA',
    borderRadius: widthPixel(20),
  },
  title: {
    marginBottom: widthPixel(3),
  },
  optionList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionItem: {
    width: '44.5%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: widthPixel(5),
  },
  optionText: {
    marginLeft: widthPixel(5),
  },
});
