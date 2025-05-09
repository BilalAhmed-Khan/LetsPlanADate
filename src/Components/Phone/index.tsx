import React, {useState} from 'react';
import {View} from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import styles from './styles';
import {PhoneNumberTextInputProps} from '../../Interfaces';
import Text from '../Text';
import {colors} from '../../Utils/color';
import {font} from '../../Utils/helpers';

const PhoneNumberTextInput: React.FC<PhoneNumberTextInputProps> = props => {
  const {
    errors,
    submitted,
    defaultValue,
    onChangeText,
    value,
    onChangeCountry,
    defaultCode,
    onBlur,
  } = props;

  const [isFocused, setIsFocused] = useState(false);

  return (
    <>
      <View style={styles.container}>
        <View style={styles.labelcontainer}>
          <Text
            size={13}
            family="JosefinSans"
            weight="bold"
            style={[styles.label, isFocused && {color: 'black'}]}>
            Phone Number
          </Text>
          <Text style={styles.required}>*</Text>
        </View>

        <PhoneInput
          containerStyle={[
            styles.textinput,
            isFocused && {borderColor: '#C2CEEE'},
          ]}
          placeholder="Enter Contact Number"
          textContainerStyle={styles.textContainerStyle}
          textInputStyle={styles.textInputStyle}
          codeTextStyle={styles.codeTextStyle}
          textInputProps={{
            placeholderTextColor: colors.placeholder,
            onFocus: () => setIsFocused(true),
            onBlur: () => {
              setIsFocused(false);
              onBlur?.(); // Call parent blur if needed
            },
          }}
          //   onChangeFormattedText={onChangeText}
          //   onChangeCountry={onChangeCountry}
          defaultCode={defaultCode || 'GB'}
          value={value || ''}
        />

        {errors && <Text style={styles.error}>{errors}</Text>}
      </View>
    </>
  );
};

export default PhoneNumberTextInput;
