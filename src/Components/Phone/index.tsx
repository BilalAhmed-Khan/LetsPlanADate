import React, { useState } from 'react';
import { View } from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import styles from './styles';
import { PhoneNumberTextInputProps } from '../../Interfaces';
import Text from '../Text';
import { colors } from '../../Utils/color';

const PhoneNumberTextInput: React.FC<PhoneNumberTextInputProps> = props => {
  const {
    error,
    onChangeText,
    value,
    onChangeCountry,
    defaultCode,
    onBlur,
    label = 'Phone #',
    placeholder
  } = props;

  const [isFocused, setIsFocused] = useState(false);

  const handleChangeCountry = (country: any) => {
    if (onChangeCountry) {
      onChangeCountry(country.cca2, country.callingCode?.[0]);
    }
  };

  const PhoneInputComponent = PhoneInput as any;

  return (
    <View style={styles.container}>
      <View style={styles.labelcontainer}>
        <Text
          size={13}
          family="JosefinSans"
          weight="bold"
          style={[styles.label, isFocused && { color: 'black' }]}>
          {label}
        </Text>
        <Text weight='bold' style={styles.required}>*</Text>
      </View>

      <PhoneInputComponent
        containerStyle={[
          styles.textinput,
          isFocused && { borderColor: '#C2CEEE' },
        ]}
        placeholder={placeholder ?? "Enter phone #"}
        textContainerStyle={styles.textContainerStyle}
        textInputStyle={styles.textInputStyle}
        codeTextStyle={styles.codeTextStyle}
        textInputProps={{
          placeholderTextColor: colors.black,
          onFocus: () => setIsFocused(true),
          onBlur: (e: any) => {
            setIsFocused(false);
            onBlur?.(e);
          },
          maxLength: 11
        }}
        onChangeText={onChangeText}
        onChangeCountry={handleChangeCountry}
        defaultCode={defaultCode as any || 'US'}
        value={value || ''}
      />

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

export default PhoneNumberTextInput;
