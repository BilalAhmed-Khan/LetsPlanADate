import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { OptionButton } from '../OptionButton';
import Text from '../Text';
import Row from '../Row';

interface OptionsSelectionFilterProps {
  title: string;
  data: string[];
  onChange: (selected: Record<string, boolean>) => void;
  containerStyle?: object;
  id?: string;
  length?: number;
}

export const OptionsSelectionFilter: React.FC<OptionsSelectionFilterProps> = ({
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


  console.log("THIS IS LENGTH", length, typeof (length));


  return (
    <View style={[styles.container, containerStyle]}>
      {/* <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={styles.title}>
        {title}
      </Text> */}
      <View style={styles.optionList}>
        {data.map((option: string, index: number) => (
          <View key={option} style={styles.optionItem}>
            <OptionButton
              check={selectedOptions[option] || false}
              setCheck={() => handleToggle(option)}
            />
            <Row>
              <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
                {/* {
                    console.log("THIS IS ID", id , typeof(id))
                } */}
                {id && (
                  <Text
                    size={14}
                    family="PlusJakartaSans"
                    style={styles.optionText}>
                      {option}
                    {/* {
                      (index == length - 1) ?
                        option :
                        `${ index + 1}. ${option}`
                      } */}

                  </Text>
                )}
                {/* <Text
                  size={14}
                  family="PlusJakartaSans"
                  style={[styles.optionText, {flexShrink: 1}]}>
                  {option}
                </Text> */}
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
    // paddingVertical: widthPixel(13),
    paddingBottom: widthPixel(13),

    paddingHorizontal: widthPixel(13),
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#5494DA',
    borderRadius: widthPixel(20),
  },
  title: {
    marginBottom: widthPixel(3),
    // width:'70%',
    // backgroundColor:'red'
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
