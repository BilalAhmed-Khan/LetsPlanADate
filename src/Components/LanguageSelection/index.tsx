import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {vh, widthPixel} from '../../Utils/helpers';
import {OptionButton} from '../OptionButton';
import Text from '../Text';
import Row from '../Row';

interface OptionSelectionProps {
  title: string;
  data: string[];
  onChange: (selected: Record<string, boolean>) => void;
  containerStyle?: object;
  id?: string;
}

export const OptionSelection: React.FC<OptionSelectionProps> = ({
  title,
  data,
  onChange,
  containerStyle,
  id,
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
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={styles.title}>
        {title}
      </Text>
      <View style={styles.optionList}>
        {data.map((option: string, index: number) => (
          <View key={option} style={styles.optionItem}>
            <OptionButton
              check={selectedOptions[option] || false}
              setCheck={() => handleToggle(option)}
            />
            <Row>
              <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>
                {id && (
                  <Text
                    size={14}
                    family="PlusJakartaSans"
                    style={styles.optionText}>
                    {index + 1}.
                  </Text>
                )}
                <Text
                  size={13}
                  family="PlusJakartaSans"
                  style={[styles.optionText, {flexShrink: 1}]}>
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
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#5494DA',
    borderRadius: widthPixel(10),
  },
  title: {
    marginBottom: 16,
  },
  optionList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionItem: {
    width: '46%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  optionText: {
    marginLeft: vh * 0.5,
  },
});
