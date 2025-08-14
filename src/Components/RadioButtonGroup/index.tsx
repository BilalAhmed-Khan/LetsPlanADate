import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { font, heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../Text';

interface RadioButtonGroupProps {
  question?: string;
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
  columnLayout?: boolean; // NEW PROP
}

const RadioButtonGroup: React.FC<RadioButtonGroupProps> = ({
  question,
  options = [],
  selectedOption,
  onSelect,
  columnLayout = false, // DEFAULT: false (i.e., row layout)
}) => {
  const layoutStyle = columnLayout ? styles.optionColumn : styles.optionRow;

  return (
    <View style={styles.container}>
      {question && (
        <Text weight="semibold" size={20} style={styles.question}>
          {question}
        </Text>
      )}
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={layoutStyle}
            onPress={() => onSelect(option)}>
            <View style={styles.radioOuter}>
              {selectedOption === option && <View style={styles.radioInner} />}
            </View>
            <Text size={14} family="PlusJakartaSans" style={styles.optionText}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default RadioButtonGroup;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#1B9EF6',
    borderRadius: vh * 4,
    padding: heightPixel(20),
    width: widthPixel(333),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  question: {
    marginBottom: heightPixel(16),
    lineHeight: font(26)
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginBottom: heightPixel(12),
  },
  optionColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: heightPixel(12),
  },
  radioOuter: {
    height: heightPixel(20),
    width: heightPixel(20),
    borderRadius: heightPixel(10),
    borderWidth: 1.5,
    borderColor: '#4da6ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: widthPixel(8),
    backgroundColor: "#D8F0FF"
  },
  radioInner: {
    height: heightPixel(10),
    width: heightPixel(10),
    borderRadius: heightPixel(5),
    backgroundColor: '#4da6ff',
  },
  optionText: {
    fontSize: 14,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
});
