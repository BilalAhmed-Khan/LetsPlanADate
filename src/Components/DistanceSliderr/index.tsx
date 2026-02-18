import React from 'react';
import { View, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import Text from '../Text';
import { colors } from '../../Utils/color';

type Props = {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  unit?: string; // e.g. "km"
  label?: string; // e.g. translated "Distance"
};

const BRAND = '#5494DA';

const DistanceSliderr: React.FC<Props> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  unit = 'miles',
  label = 'Distance',
}) => {
  return (
    <View style={styles.container}>
      <Text weight='medium' size={18} style={styles.label}>{label}</Text>
      <View style={styles.header}>
        <Slider
          value={value}
          onValueChange={onChange}
          minimumValue={min}
          maximumValue={max}
          step={step}
          minimumTrackTintColor={BRAND}   // covered length color
          maximumTrackTintColor="#E0E6EE" // unfilled track
          thumbTintColor={BRAND}          // the moving circle color
          style={styles.slider}
        />
        {showValue && (
          <Text weight='regular' size={10} style={styles.value}>
            {value}{unit ? ` ${unit}` : ''}
          </Text>
        )}
      </View>


    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    alignItems:'center'
  },
  label: {
    color: colors.black
    // fontSize: 16, 
    // fontWeight: '600' 
  },
  value: {
    // fontSize: 16, 
    // fontWeight: '600', 
    color: colors.black,
  },
  slider: { width: '80%', height: 40 },
  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -6,
  },
  rangeText: { fontSize: 12, color: '#6A7683' },
});

export default DistanceSliderr;
