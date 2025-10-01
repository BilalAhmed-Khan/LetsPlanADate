import React, { useState } from 'react';
import { View } from 'react-native';
import Slider from 'rn-range-slider';
import { styles } from './styles';
import Text from '../Text';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';

// Helper to convert decimal feet to feet and inches string
const feetToFeetInches = (value: number) => {
  const feet = Math.floor(value);
  const inches = Math.round((value - feet) * 12);
  return `${feet}'${inches}`;
};

const HeightSlider = ({ height: pHeight, setHeight: pSetHeight }) => {
  const [height, setHeight] = useState(4.1);

  return (
    <View style={styles.container}>
      <Text size={20} weight='semibold' style={styles.label}>What’s your height?</Text>
      <View style={styles.sliderWrapper}>
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>{feetToFeetInches(pHeight || height)}</Text>
        </View>
        <Slider
          style={styles.slider}
          min={0}
          max={10}
          step={0.1}
          low={pHeight || height}
          disableRange={true}
          floatingLabel={false}
          onValueChanged={val => pSetHeight ? pSetHeight(val) : setHeight(val)}
          renderThumb={() => <View style={{ width: 24, height: heightPixel(24), borderRadius: 12, backgroundColor: '#fff', borderWidth: 2, borderColor: colors.primary }} />}
          renderRail={() => <View style={{ height: heightPixel(6), borderRadius: 3, backgroundColor: '#98cff7', flex: 1 }} />}
          renderRailSelected={() => <View style={{ height: heightPixel(6), borderRadius: 3, backgroundColor: '#307ECC', flex: 1 }} />}
        />
        <View style={styles.scale}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(val => (
            <View
              key={val}
              style={[{ position: 'absolute', left: `${(val / 10) * 100}%` }]}>
              <View style={[styles.tick, val % 2 === 0 && styles.minorTick]} />
              {val % 2 === 0 && <Text style={styles.scaleLabel}>{val}</Text>}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default HeightSlider;
