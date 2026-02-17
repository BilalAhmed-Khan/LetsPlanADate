import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Slider from 'rn-range-slider';
import Text from '../../Text';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import { colors } from '../../../Utils/color';
import { useTranslation } from 'react-i18next';

// Helper to convert decimal feet to feet and inches string
const feetToFeetInches = (value: number) => {
  const feet = Math.floor(value);
  const inches = Math.round((value - feet) * 12);
  return `${feet}'${inches}`;
};

interface EditProfileHeightSliderProps {
  height: number;
  setHeight: (height: number) => void;
}

const EditProfileHeightSlider: React.FC<EditProfileHeightSliderProps> = ({ height: pHeight, setHeight: pSetHeight }) => {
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

  // Memoize renderers so Slider doesn't think props changed every render
  const renderThumb = useCallback(() => (
    <View style={sliderStyles.thumb} />
  ), []);

  const renderRail = useCallback(() => (
    <View style={sliderStyles.rail} />
  ), []);

  const renderRailSelected = useCallback(() => (
    <View style={sliderStyles.railSelected} />
  ), []);

  return (
    <View style={sliderStyles.container}>
      <Text size={20} weight='semibold' style={sliderStyles.label}>{t('options.heightQuestion')}</Text>
      <View style={sliderStyles.sliderWrapper}>
        <View style={sliderStyles.bubble}>
          <Text style={sliderStyles.bubbleText}>{feetToFeetInches(currentValue)}</Text>
        </View>
        <Slider
          style={sliderStyles.slider}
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
        <View style={sliderStyles.scale}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(val => (
            <View
              key={val}
              style={[sliderStyles.scaleItem, { left: `${(val / 10) * 100}%` }]}>
              <View style={[sliderStyles.tick, val % 2 === 0 && sliderStyles.minorTick]} />
              {val % 2 === 0 && <Text style={sliderStyles.scaleLabel}>{val}</Text>}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const sliderStyles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPixel(10),
    backgroundColor: colors.secondary,
    borderRadius: vh * 4,
    width: '100%',
    alignSelf: 'center',
    borderWidth: 3,
    borderColor: colors.primary,
    marginTop: heightPixel(10),
    justifyContent: 'center',
  },
  label: {
    marginBottom: heightPixel(10),
    color: colors.darkBlack,
    marginTop: vh * 1,
  },
  sliderWrapper: {
    position: 'relative',
    alignItems: 'center',
  },
  bubble: {
    width: widthPixel(41.5),
    height: heightPixel(38.5),
    backgroundColor: '#5494DA',
    borderRadius: widthPixel(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vh * 1,
  },
  bubbleText: {
    color: colors.secondary,
    fontWeight: 'bold',
  },
  slider: {
    width: vw * 90,
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '10%',
    paddingHorizontal: 4,
    marginTop: 5,
    marginBottom: vh * 6,
    position: 'relative',
  },
  scaleItem: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -6 }],
  },
  tick: {
    width: 1.5,
    height: 10,
    backgroundColor: 'gray',
    marginBottom: 2,
  },
  minorTick: {
    height: 6,
    backgroundColor: '#bbb',
  },
  scaleLabel: {
    fontSize: 12,
    color: 'gray',
    marginTop: 2,
  },
  thumb: {
    width: 24,
    height: heightPixel(24),
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  rail: {
    height: heightPixel(6),
    borderRadius: 3,
    backgroundColor: '#98cff7',
    flex: 1,
  },
  railSelected: {
    height: heightPixel(6),
    borderRadius: 3,
    backgroundColor: '#307ECC',
    flex: 1,
  },
});

export default EditProfileHeightSlider;

