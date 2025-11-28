import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import RangeSlider from 'rn-range-slider';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';

interface DistanceSliderProps {
  distance?: number;
  setDistance?: (value: number) => void;
}

const DistanceSlider = ({ distance: pDistance, setDistance: pSetDistance }: DistanceSliderProps) => {
  const [distance, setDistance] = useState(10);

  const handleValueChange = useCallback((low: number, high: number) => {
    pSetDistance ? pSetDistance(low) : setDistance(low);
  }, [pSetDistance]);

  const renderThumb = () => <View style={styles.thumb} />;
  const renderRail = () => <View style={styles.rail} />;
  const renderRailSelected = () => <View style={styles.railSelected} />;
  // const renderNotch = () => <View style={styles.notch} ></View>;
  const renderNotch = (distance: number) => <View style={styles.labelContainer}>
    <Text style={styles.labelText}>Up to {distance} miles</Text>
    <View style={styles.vShape} />
  </View>;

  const scaleValues = Array.from({ length: 11 }, (_, i) => i * 25);

  return (
    <View style={styles.container}>
      {/* <View style={styles.labelContainer}>
        <Text style={styles.labelText}>Up to {distance} miles</Text>
        <View style={styles.vShape} />
      </View> */}

      <View style={styles.sliderWrapper}>
        <RangeSlider
          style={styles.slider}
          min={0}
          max={250}
          step={1}
          low={pDistance || distance}
          disableRange={true}
          floatingLabel={false}
          renderThumb={renderThumb}
          renderRail={renderRail}
          renderRailSelected={renderRailSelected}
          renderNotch={renderNotch}
          onValueChanged={handleValueChange}
        />

        <View style={styles.scaleContainer}>
          {scaleValues.map(value => {
            const isMajorTick = value % 50 === 0;
            return (
              <View
                key={value}
                style={[styles.scaleItem, { left: `${(value / 250) * 100}%` }]}>
                <View style={[styles.tick, !isMajorTick && styles.minorTick]} />
                {isMajorTick && <Text style={styles.scaleLabel}>{value}</Text>}
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
    width: widthPixel(318),
    marginLeft: 6,
  },
  labelContainer: {
    width: widthPixel(101),
    height: heightPixel(37.51),
    backgroundColor: '#307ECC',
    borderRadius: heightPixel(16),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: vh * 3,
  },
  labelText: {
    color: 'white',
    fontSize: 13,
  },
  sliderWrapper: {
    width: '100%',
    position: 'relative',
    paddingBottom: 29,
    // paddingHorizontal: widthPixel(10),
    alignSelf: 'center',
  },
  slider: {
    width: '100%',
    borderRadius: vh * 7,
    alignSelf: 'center',
  },
  rail: {
    flex: 1,
    height: heightPixel(6.36),
    borderRadius: vh * 7,
    backgroundColor: '#98cff7',
  },
  railSelected: {
    height: heightPixel(6.36),
    backgroundColor: '#307ECC',
    borderRadius: vh * 7,
  },
  thumb: {
    width: widthPixel(19.08),
    height: heightPixel(19.08),
    borderRadius: vh * 5,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: 'white',
  },
  notch: {
    width: vh,
    height: vh,
    borderRadius: vh * 2,
    backgroundColor: '#307ECC',
  },
  scaleContainer: {
    position: 'absolute',
    bottom: -5,
    left: -5,
    right: 30,
    height: 30,
  },
  scaleItem: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: 11 }],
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
  vShape: {
    position: 'absolute',
    top: heightPixel(37),
    width: widthPixel(30),
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: heightPixel(15),
    borderRightWidth: heightPixel(15),
    borderTopWidth: heightPixel(10),
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#307ECC',
    transform: [{ scaleX: 1.2 }], // Makes it a V shape instead of triangle
  },
});

export default DistanceSlider;
