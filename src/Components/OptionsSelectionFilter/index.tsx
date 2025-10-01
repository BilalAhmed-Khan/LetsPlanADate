import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { widthPixel } from '../../Utils/helpers';
import { OptionButton } from '../OptionButton';
import Text from '../Text';
import Row from '../Row';

interface OptionsSelectionFilterProps {
  title?: string;
  data: string[];
  onChange: (selected: string | null) => void;
  containerStyle?: object;
  id?: string;
  length?: number;
}

export const OptionsSelectionFilter: React.FC<OptionsSelectionFilterProps> = ({
  data,
  onChange,
  containerStyle,
  id,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleSelect = (option: string): void => {
    const newValue = option === selectedOption ? null : option; // allow deselect if same
    setSelectedOption(newValue);
    onChange(newValue);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.optionList}>
        {data.map((option: string) => (
          <View key={option} style={styles.optionItem}>
            <OptionButton
              check={selectedOption === option}
              setCheck={() => handleSelect(option)}
            />
            <Row>
              <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
                {id && (
                  <Text
                    size={14}
                    family="PlusJakartaSans"
                    style={styles.optionText}>
                    {option}
                  </Text>
                )}
              </View>
            </Row>
          </View>
        ))}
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
