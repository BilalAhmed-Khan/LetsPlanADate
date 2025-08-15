import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';

type Props = {
  value: boolean;
  onChange: (val: boolean) => void;
  label?: string;
};

const AppleToggle: React.FC<Props> = ({ value, onChange, label }) => {
  return (
    <View style={styles.container}>
      {/* {label && <Text style={styles.label}>{label}</Text>} */}
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#E5E5EA', true: '#34C759' }} // iOS green
        thumbColor={value ? '#ffffff' : '#ffffff'} // keep white thumb like iOS
        ios_backgroundColor="#E5E5EA" // needed for iOS false state
        style={styles.switch}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  label: {
    fontSize: 16,
    color: '#000',
  },
  switch: {
    transform: [{ scaleX: 1 }, { scaleY: 1 }], // change scale if you want bigger
  },
});

export default AppleToggle;
