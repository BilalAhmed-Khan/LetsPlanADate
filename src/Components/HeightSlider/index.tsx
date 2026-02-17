import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import Slider from 'rn-range-slider';
import { styles } from './styles';
import Text from '../Text';
import { heightPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import { useTranslation } from 'react-i18next';

// Helper to convert decimal feet to feet and inches string
const feetToFeetInches = (value: number) => {
  const feet = Math.floor(value);
  const inches = Math.round((value - feet) * 12);
  return `${feet}'${inches}`;
};

const HeightSlider = ({ height: pHeight, setHeight: pSetHeight }) => {
  const { t } = useTranslation('onboarding');
  // keep internal state; sync from prop only when it actually changes
  const [height, setHeight] = useState(4.1);
  const isControlled = useMemo(() => typeof pHeight === 'number', [pHeight]);
  const currentValue = isControlled ? (pHeight as number) : height;
  const lastSentRef = useRef<number>(currentValue);

  // Sync internal state from controlled prop without causing loops
  useEffect(() => {
    if (!isControlled) return;
    if (typeof pHeight === 'number' && pHeight !== height) {
      setHeight(pHeight);
    }
  }, [isControlled, pHeight]);

  const handleChange = useCallback((val: number) => {
    // guard to avoid redundant updates that can cascade
    if (val === lastSentRef.current) return;
    lastSentRef.current = val;

    if (isControlled && pSetHeight) {
      pSetHeight(val);
    } else {
      setHeight(val);
    }
  }, [isControlled, pSetHeight]);

  // Memoize renderers so Slider doesn’t think props changed every render
  const renderThumb = useCallback(() => (
    <View style={{ width: 24, height: heightPixel(24), borderRadius: 12, backgroundColor: '#fff', borderWidth: 2, borderColor: colors.primary }} />
  ), []);

  const renderRail = useCallback(() => (
    <View style={{ height: heightPixel(6), borderRadius: 3, backgroundColor: '#98cff7', flex: 1 }} />
  ), []);

  const renderRailSelected = useCallback(() => (
    <View style={{ height: heightPixel(6), borderRadius: 3, backgroundColor: '#307ECC', flex: 1 }} />
  ), []);

  return (
    <View style={styles.container}>
      <Text size={20} weight='semibold' style={styles.label}>{t('options.heightQuestion')}</Text>
      <View style={styles.sliderWrapper}>
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>{feetToFeetInches(currentValue)}</Text>
        </View>
        <Slider
          style={styles.slider}
          min={0}
          max={10}
          step={0.1}
          low={currentValue}
          disableRange={true}
          floatingLabel={false}
          onValueChanged={handleChange}
          renderThumb={renderThumb}
          renderRail={renderRail}
          renderRailSelected={renderRailSelected}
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