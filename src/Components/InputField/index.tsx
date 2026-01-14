import React, { FC, useState } from 'react';
import {
  Image,
  TextInput,
  TouchableOpacity,
  View,
  ImageSourcePropType,
} from 'react-native';
import styles from './styles';
import { FormikContextType, useFormikContext } from 'formik';
import { IInputField } from '../../Interfaces';
import { colors } from '../../Utils/color';
import { vh, vw } from '../../Utils/helpers';
import Text from '../Text';
import { images } from '../../Assets/Images';

type Ref = TextInput;

const InputField = React.forwardRef<Ref, IInputField>(
  (
    {
      name,
      label,
      error,
      leftIcon,
      children,
      rightIcon,
      leftIconStyle,
      rightIconStyle,
      onPressRightIcon,
      secureTextEntry = false,
      eyeIconStyle,
      containerStyle,
      disabled,
      textInputContainerStyle,
      placeholderTextColor,
      onChangeText,
      value,
      placeholder,
      style,
      labelStyle,
      returnKeyType,
      multiline,
      keyboardType,
      required,
      requiredStyle,
      ...props
    },
    ref,
  ) => {
    const formik = name ? useFormikContext() : null;
    const [showPassword, setShowPassword] = useState(secureTextEntry);
    const [focused, setFocused] = useState(false);

    // Extract editable from props if it exists, otherwise default to true (unless disabled)
    const editableFromProps = (props as any).editable;
    const isEditable = !disabled && editableFromProps !== false;
    
    const inputProps = {
      ...props,
      editable: isEditable,
      ref,
      placeholderTextColor: placeholderTextColor
        ? placeholderTextColor
        : colors.placeholder,
      secureTextEntry: showPassword,
      onChangeText: name && formik ? formik.handleChange(name) : onChangeText,
      returnKeyType: returnKeyType ? returnKeyType : 'default',
      autoCorrect: false,
      keyboardType: keyboardType,
      value: value,
      placeholder: placeholder
        ? placeholder + (required ? '' : ' ')
        : required
          ? ''
          : 'Optional',
      multiline: multiline ? true : false,
      style: [
        styles.textInput,
        (leftIcon || rightIcon || secureTextEntry) && { width: '90%' },
        !leftIcon && { paddingLeft: vw * 3 },
        leftIcon && secureTextEntry && { width: '80%' },
        style,
      ],
      onFocus: () => setFocused(true),
      onBlur: () => setFocused(false),
      ...(multiline ? { height: '100%', textAlignVertical: 'top' as const } : {}),
      ...(!isEditable ? { pointerEvents: 'none' as const } : {}),
    };

    const errorName =
      name &&
        formik?.touched[name as keyof typeof formik.touched] &&
        formik?.errors[name as keyof typeof formik.errors]
        ? formik.errors[name as keyof typeof formik.errors]
        : null;

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <View style={[styles.row]}>
            <Text
              family="JosefinSans"
              size={14}
              weight="bold"
              style={[styles.label, focused && { color: 'black' }, labelStyle]}>
              {label}
            </Text>
            {required && (
              <Text weight='bold' style={[styles.required, requiredStyle]}>*</Text>
            )}
          </View>
        )}
        <View
          style={[
            styles.row,
            styles.textInputContainer,
            focused && {
              borderColor: '#C2CEEE',
              borderWidth: 5,
            },
            multiline && { height: vh * 15, borderRadius: vh },
            textInputContainerStyle,
          ]}>
          {leftIcon && (
            <View style={styles.leftIcon}>
              <Image
                style={[
                  styles.inheritContainer,
                  focused && { tintColor: '#242E49' },
                  leftIconStyle,
                ]}
                source={leftIcon}
              />
            </View>
          )}
          {children ? (
            React.cloneElement(children as React.ReactElement, inputProps)
          ) : (
            <TextInput {...inputProps} />
          )}
          {rightIcon ? (
            <TouchableOpacity
              onPress={onPressRightIcon}
              style={[styles.eyeView]}>
              <Image
                style={[styles.inheritContainer, rightIconStyle]}
                source={rightIcon}
              />
            </TouchableOpacity>
          ) : secureTextEntry ? (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              disabled={!secureTextEntry}
              style={[styles.eyeView]}>
              {secureTextEntry && (
                <Image
                  style={[styles.inheritContainer, eyeIconStyle]}
                  source={
                    showPassword ? images.icons.hideEye : images.icons.eye
                  }
                />
              )}
            </TouchableOpacity>
          ) : null}
        </View>

        {errorName || error ? (
          <Text style={styles.errorText}>{errorName || error}</Text>
        ) : null}
      </View>
    );
  },
);
export default InputField;
