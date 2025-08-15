import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { OptionButton } from '../OptionButton';
import Text from '../Text';
import Row from '../Row';

interface HabitsSelectionProps {
  title?: string;
  data: string[];
  onChange: (selected: Record<string, boolean>) => void;
  containerStyle?: object;
  id?: string;
  optionListStyle?: object;
  optionItemStyle?: object;
}

export const HabitsSelection: React.FC<HabitsSelectionProps> = ({
  title,
  data,
  onChange,
  containerStyle,
  id,
  optionListStyle,
  optionItemStyle,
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
        {data.map((option: string, index: number) => (
          <View key={option} style={[styles.optionItem, optionItemStyle]}>
            <OptionButton
              check={selectedOptions[option] || false}
              setCheck={() => handleToggle(option)}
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
    // width: '100%',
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
    // paddingRight: widthPixel(5),
    marginLeft: widthPixel(5),
  },
});
