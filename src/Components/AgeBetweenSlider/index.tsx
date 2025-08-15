import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import Text from '../Text';

const BRAND = '#5494DA';

export default function AgeRangeSliderCommunity({ min = 18, max = 100, onChange }) {
  const [low, setLow] = useState(25);
  const [high, setHigh] = useState(50);

  const handleLowChange = (value: number) => {
    setLow(value);
    onChange?.(value, high);
  };

  const handleHighChange = (value: number) => {
    setHigh(value);
    onChange?.(low, value);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
         <Text weight='medium' size={18} style={styles.label}>Age Between {low} to  {high}</Text>
        {/* <Text style={styles.value}>Age Between {low} to  {high}</Text> */}
      </View>

      {/* Track background */}
      <View style={styles.trackContainer}>
        <View style={styles.trackBackground} />
        <View
          style={[
            styles.trackFill,
            {
              left: `${((low - min) / (max - min)) * 100}%`,
              right: `${100 - ((high - min) / (max - min)) * 100}%`,
            },
          ]}
        />

        {/* Low thumb */}
        <Slider
          style={styles.slider}
          minimumValue={min}
          maximumValue={high - 1}
          step={1}
          value={low}
          minimumTrackTintColor="transparent"
          maximumTrackTintColor="transparent"
          thumbTintColor={BRAND}
          onValueChange={handleLowChange}
        />

        {/* High thumb */}
        <Slider
          style={[styles.slider, styles.absoluteSlider]}
          minimumValue={low + 1}
          maximumValue={max}
          step={1}
          value={high}
          minimumTrackTintColor="transparent"
          maximumTrackTintColor="transparent"
          thumbTintColor={BRAND}
          onValueChange={handleHighChange}
        />
      </View>

      {/* Min/Max Labels */}
      {/* <View style={styles.rangeRow}>
        <Text style={styles.rangeText}>{min} years</Text>
        <Text style={styles.rangeText}>{max} years</Text>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    //  fontSize: 16, 
    //  fontWeight: '600'
     },
  value: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },

  trackContainer: {
    position: 'relative',
    height: 40,
    justifyContent: 'center',
  },
  trackBackground: {
    position: 'absolute',
    height: 4,
    backgroundColor: '#E0E6EE',
    width: '100%',
    borderRadius: 2,
  },
  trackFill: {
    position: 'absolute',
    height: 4,
    backgroundColor: BRAND,
    borderRadius: 2,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  absoluteSlider: {
    position: 'absolute',
    top: 0,
  },

  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -6,
  },
  rangeText: { fontSize: 12, color: '#6A7683' },
});


// import React, { useState } from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Slider from '@react-native-community/slider';

// const BRAND = '#5494DA';

// export default function AgeRangeSliderCommunity({ min = 18, max = 100, onChange }) {
//   const [low, setLow] = useState(25);
//   const [high, setHigh] = useState(50);

//   const handleLowChange = (value: number) => {
//     setLow(value);
//     onChange?.(value, high);
//   };

//   const handleHighChange = (value: number) => {
//     setHigh(value);
//     onChange?.(low, value);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.label}>Age Range</Text>
//         <Text style={styles.value}>{low} - {high} years</Text>
//       </View>

//       {/* First Slider (low handle) */}
//       <Slider
//         style={styles.slider}
//         minimumValue={min}
//         maximumValue={high - 1}
//         step={1}
//         value={low}
//         minimumTrackTintColor={BRAND}
//         maximumTrackTintColor="transparent"
//         thumbTintColor={BRAND}
//         onValueChange={handleLowChange}
//       />

//       {/* Second Slider (high handle) */}
//       <Slider
//         style={[styles.slider, styles.overlay]}
//         minimumValue={low + 1}
//         maximumValue={max}
//         step={1}
//         value={high}
//         minimumTrackTintColor="transparent"
//         maximumTrackTintColor="#E0E6EE"
//         thumbTintColor={BRAND}
//         onValueChange={handleHighChange}
//       />

//       {/* Min/Max Labels */}
//       <View style={styles.rangeRow}>
//         <Text style={styles.rangeText}>{min} years</Text>
//         <Text style={styles.rangeText}>{max} years</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { width: '100%' },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 6,
//   },
//   label: { fontSize: 16, fontWeight: '600' },
//   value: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
//   slider: { width: '100%', height: 40 },
//   overlay: {
//     position: 'absolute',
//     top: 22, // align over the first slider's track
//   },
//   rangeRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: -6,
//   },
//   rangeText: { fontSize: 12, color: '#6A7683' },
// });
