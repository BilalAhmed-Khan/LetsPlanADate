import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { OptionButton } from '../OptionButton';
import Text from '../Text';
import Row from '../Row';

interface OptionSelectionProps {
  title: string;
  data: string[];
  onChange: (selected: Record<string, boolean>) => void;
  containerStyle?: object;
  id?: string;
  length?: number;
}

export const OptionSelection: React.FC<OptionSelectionProps> = ({
  title,
  data,
  onChange,
  containerStyle,
  id,
  length
}) => {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, boolean>
  >({});

  const handleToggle = (option: string): void => {
    const updated = {
      ...selectedOptions,
      [option]: !selectedOptions[option],
    };
    setSelectedOptions(updated);
    onChange(updated);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <Text
        size={18}
        family="JosefinSans"
        weight="semibold"
        style={styles.title}>
        {title}
      </Text>
      <View style={styles.optionList}>
        {data.map((option: string, index: number) => (
          <TouchableOpacity activeOpacity={0.7} onPress={() => handleToggle(option)} key={option} style={styles.optionItem}>
            <OptionButton
              check={selectedOptions[option] || false}
              setCheck={() => handleToggle(option)}
              containerStyle={{ marginTop: heightPixel(5) }}
            />
            <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
              {id && (
                <Text
                  size={14}
                  family="PlusJakartaSans"
                  style={styles.optionText}>
                  {
                    (index == (length || 0) - 1) ?
                      option :
                      `${index + 1}. ${option}`
                  }
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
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
    marginBottom: widthPixel(5),
  },
  optionText: {
    // paddingRight: widthPixel(5),
    marginLeft: widthPixel(5),
  },
});
