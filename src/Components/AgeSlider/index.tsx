import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import RangeSlider from 'rn-range-slider';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../Text';

const AgeSlider = ({ minAge: minAgeP, maxAge: maxAgeP, setMinAge: setMinAgeP, setMaxAge: setMaxAgeP }) => {
  const [minAge, setMinAge] = useState(25);
  const [maxAge, setMaxAge] = useState(45);

  const handleValueChange = useCallback((low: number, high: number) => {
    setMinAgeP ? setMinAgeP(low) : setMinAge(low);
    setMaxAgeP ? setMaxAgeP(high) : setMaxAge(high);
  }, []);

  const renderThumb = () => <View style={styles.thumb} />;
  const renderRail = () => <View style={styles.rail} />;
  const renderRailSelected = () => <View style={styles.railSelected} />;
  const renderNotch = (item: any) => <View style={styles.notch}><Text size={13} style={{ color: 'white' }}>{item}</Text></View>;

  const scaleValues = Array.from({ length: 9 }, (_, i) => 18 + i * 10); // 18, 28, ..., 98

  return (
    <View style={styles.wrapper}>
      {/* <View style={styles.labelContainer}>
        <Text style={styles.labelText}>
          {minAge} - {maxAge} years old
        </Text>
      </View> */}

      <View style={styles.sliderContainer}>
        <RangeSlider
          style={styles.slider}
          min={18}
          max={99}
          step={1}
          low={minAgeP || minAge}
          high={maxAgeP || maxAge}
          // floatingLabel={false}
          floatingLabel={true}
          renderThumb={renderThumb}
          renderRail={() => <View style={{ height: heightPixel(6), borderRadius: 3, backgroundColor: '#98cff7', flex: 1 }} />}
          renderRailSelected={() => <View style={{ height: heightPixel(6), borderRadius: 3, backgroundColor: '#307ECC', flex: 1 }} />}
          renderNotch={renderNotch}
          // renderNotch={() => null}
          // renderLabel={(value: number) => (
          //   <View
          //     style={{
          //       alignItems: 'center',
          //       justifyContent: 'center',
          //       padding: 2,
          //       backgroundColor: 'white',
          //       borderRadius: 6,
          //       elevation: 2, // shadow for Android
          //     }}
          //   >
          //     <Text style={{ color: '#000', fontSize: 12, fontWeight: '600' }}>
          //       {value}
          //     </Text>
          //   </View>
          // )}
          onValueChanged={handleValueChange}
        />

        <View style={styles.ticksContainer}>
          {scaleValues.map(val => (
            <View
              key={val}
              style={[
                styles.tickItem,
                { left: `${((val - 18) / (99 - 18)) * 100}%` },
              ]}>
              <View style={styles.tick} />
              <Text style={styles.tickLabel}>{val}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },
  labelContainer: {
    backgroundColor: '#4a90e2',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  labelText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  sliderContainer: {
    width: '100%',
    position: 'relative',
    paddingBottom: 30,
  },
  slider: {
    width: '100%',
    height: 60,
  },
  rail: {
    height: 6,
    backgroundColor: '#98cff7',
    borderRadius: 2,
  },
  railSelected: {
    height: 4,
    backgroundColor: '#5494DA',
    borderRadius: 2,
  },
  thumb: {
    width: widthPixel(20),
    height: heightPixel(20),
    borderRadius: widthPixel(20 / 2),
    backgroundColor: '#fff',
  },
  notch: {
    width: widthPixel(65),
    height: heightPixel(31),
    backgroundColor: '#4a90e2',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
    top: -5,
  },
  ticksContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 30,
  },
  tickItem: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -6 }],
  },
  tick: {
    width: 2,
    height: 10,
    backgroundColor: '#999',
    marginBottom: 2,
  },
  tickLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
});

export default AgeSlider;
