import React, { FC, memo } from 'react';
import { Text as RNText, StyleSheet } from 'react-native';
import { font } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import { fonts } from '../../Assets/Fonts';
import { IText } from '../../Interfaces';

const Text: FC<IText> = ({
  style,
  children,
  family = 'JosefinSans',
  weight = 'regular',
  lines,
  size = 14,
  ...rest
}) => {
  return (
    <RNText
      {...rest}
      numberOfLines={lines}
      allowFontScaling={false}
      adjustsFontSizeToFit={false}
      style={[
        styles.text_style,
        styles[`${family}${weight}` as keyof typeof styles],
        { fontSize: font(size) },
        style,
      ]}>
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  text_style: {
    color: colors.darkBlack,
    fontSize: font(14),
    // lineHeight: heightPixel(28),
    // marginVertical: vh * 0.5,
  },
  JosefinSanssemibold: {
    fontFamily: fonts.JosefinSans.semibold,

  },
  JosefinSansregular: {
    fontFamily: fonts.JosefinSans.regular,
  },
  JosefinSansmedium: {
    fontFamily: fonts.JosefinSans.medium,
  },
  JosefinSansbold: {
    fontFamily: fonts.JosefinSans.bold,
  },
  PlusJakartaSansregular: {
    fontFamily: fonts.PlusJakartaSans.medium,
  },
  PlusJakartaSansmedium: {
    fontFamily: fonts.PlusJakartaSans.medium,
  },
  PlusJakartaSanssemibold: {
    fontFamily: fonts.PlusJakartaSans.semibold,
  },
});

export default memo(Text);
