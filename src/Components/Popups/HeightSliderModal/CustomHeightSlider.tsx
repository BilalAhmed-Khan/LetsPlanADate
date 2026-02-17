import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Slider from '@react-native-community/slider';
import Text from '../../Text';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import { colors } from '../../../Utils/color';
import { useTranslation } from 'react-i18next';

const SCREEN_WIDTH = Dimensions.get('window').width;
const MIN_VALUE = 4.0; // 4 feet minimum (4'0")
const MAX_VALUE = 8.5; // 7.5 feet maximum (7'6") - reasonable height range
const STEP = 0.1;

// Helper to convert decimal feet to feet and inches string
const feetToFeetInches = (value: number) => {
  const feet = Math.floor(value);
  const inches = Math.round((value - feet) * 12);
  return `${feet}'${inches}"`;
};

interface CustomHeightSliderProps {
  height: number;
  setHeight: (height: number) => void;
}

const CustomHeightSlider: React.FC<CustomHeightSliderProps> = ({ height: pHeight, setHeight: pSetHeight }) => {
  const { t } = useTranslation('onboarding');
  const [currentValue, setCurrentValue] = useState<number>(() => {
    const initial = typeof pHeight === 'number' ? pHeight : 5.5;
    return Math.max(MIN_VALUE, Math.min(MAX_VALUE, initial));
  });
  const lastSentRef = useRef<number>(currentValue);

  // Sync with prop changes only when modal opens or prop significantly changes
  useEffect(() => {
    if (typeof pHeight === 'number') {
      const clampedValue = Math.max(MIN_VALUE, Math.min(MAX_VALUE, pHeight));
      if (Math.abs(clampedValue - currentValue) > 0.05) {
        setCurrentValue(clampedValue);
        lastSentRef.current = clampedValue;
      }
    }
  }, [pHeight]);

  const handleValueChange = useCallback((value: number) => {
    const roundedValue = Math.round(value / STEP) * STEP;
    const clampedValue = Math.max(MIN_VALUE, Math.min(MAX_VALUE, roundedValue));
    
    // Only update if value actually changed significantly to prevent flashing
    if (Math.abs(clampedValue - lastSentRef.current) >= STEP) {
      setCurrentValue(clampedValue);
      lastSentRef.current = clampedValue;
      if (pSetHeight) {
        pSetHeight(clampedValue);
      }
    }
  }, [pSetHeight]);

  const displayValue = useMemo(() => feetToFeetInches(currentValue), [currentValue]);

  return (
    <View style={sliderStyles.container}>
      <Text size={20} weight='semibold' style={sliderStyles.label}>{t('options.heightQuestion')}</Text>
      <View style={sliderStyles.sliderWrapper}>
        <View style={sliderStyles.bubble}>
          <Text size={16} weight='bold' style={sliderStyles.bubbleText}>{displayValue}</Text>
        </View>
        
        <View style={sliderStyles.sliderContainer}>
          <Slider
            style={sliderStyles.slider}
            minimumValue={MIN_VALUE}
            maximumValue={MAX_VALUE}
            step={STEP}
            value={currentValue}
            onValueChange={handleValueChange}
            minimumTrackTintColor={colors.primary || '#5494DA'}
            maximumTrackTintColor="#98cff7"
            thumbTintColor="#fff"
          />
        </View>
        
        {/* Scale */}
        {/* <View style={sliderStyles.scale}>
          {[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5].map(val => (
            <View
              key={val}
              style={[sliderStyles.scaleItem, { left: `${((val - MIN_VALUE) / (MAX_VALUE - MIN_VALUE)) * 100}%` }]}>
              <View style={sliderStyles.tick} />
              <Text style={sliderStyles.scaleLabel}>{val}'</Text>
            </View>
          ))}
        </View> */}
      </View>
    </View>
  );
};

const sliderStyles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPixel(20),
    paddingVertical: heightPixel(20),
    backgroundColor: colors.secondary || '#F5F5F5',
    borderRadius: vh * 3,
    width: '100%',
    alignSelf: 'center',
    borderWidth: 2,
    borderColor: colors.primary || '#5494DA',
    marginTop: heightPixel(10),
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    marginBottom: heightPixel(15),
    color: colors.darkBlack || '#242E49',
    marginTop: vh * 1,
    textAlign: 'center',
  },
  sliderWrapper: {
    position: 'relative',
    alignItems: 'center',
    paddingVertical: vh * 1,
  },
  bubble: {
    width: widthPixel(80),
    height: heightPixel(50),
    backgroundColor: colors.primary || '#5494DA',
    borderRadius: widthPixel(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vh * 2,
    shadowColor: colors.primary || '#5494DA',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  bubbleText: {
    color: colors.secondary || '#FFFFFF',
    fontSize: 18,
  },
  sliderContainer: {
    width: '100%',
    paddingHorizontal: widthPixel(10),
    marginVertical: heightPixel(15),
  },
  slider: {
    width: '100%',
    height: heightPixel(40),
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: widthPixel(10),
    marginTop: heightPixel(5),
    marginBottom: vh * 1,
    position: 'relative',
    height: heightPixel(30),
  },
  scaleItem: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -15 }],
  },
  tick: {
    width: 2,
    height: 12,
    backgroundColor: '#666',
    marginBottom: 4,
  },
  scaleLabel: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
    fontWeight: '500',
  },
});

export default CustomHeightSlider;

