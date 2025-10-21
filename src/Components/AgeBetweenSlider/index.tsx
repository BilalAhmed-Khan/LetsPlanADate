import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import Text from '../Text';

const BRAND = '#5494DA';

interface AgeRangeSliderProps {
  min?: number;
  max?: number;
  onChange?: (low: number, high: number) => void;
}

export default function AgeRangeSliderCommunity({ min = 18, max = 100, onChange }: AgeRangeSliderProps) {
  const [values, setValues] = useState([25, 50]);

  const handleValuesChange = useCallback((newValues: number[]) => {
    setValues(newValues);
    onChange?.(newValues[0], newValues[1]);
  }, [onChange]);

  const customMarker = () => (
    <View style={styles.customMarker} />
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
         <Text weight='medium' size={18} style={styles.label}>Age Between {values[0]} to {values[1]}</Text>
      </View>

      {/* Multi Range Slider */}
      <View style={styles.sliderContainer}>
        <MultiSlider
          values={values}
          sliderLength={280}
          onValuesChange={handleValuesChange}
          min={min}
          max={max}
          step={1}
          allowOverlap={false}
          snapped
          customMarker={customMarker}
          selectedStyle={styles.selectedTrack}
          unselectedStyle={styles.unselectedTrack}
          trackStyle={styles.track}
          containerStyle={styles.sliderContainer}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    width: '100%',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600'
  },
  sliderContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  customMarker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: BRAND,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedTrack: {
    backgroundColor: BRAND,
    height: 4,
  },
  unselectedTrack: {
    backgroundColor: '#E0E6EE',
    height: 4,
  },
  track: {
    height: 4,
    borderRadius: 2,
  },
});