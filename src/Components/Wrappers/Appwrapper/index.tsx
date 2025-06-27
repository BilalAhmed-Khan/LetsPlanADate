import React, {FC, ElementType} from 'react';
import {ImageBackground, View, StyleSheet} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {images} from '../../../Assets/Images';

interface IWrapper {
  children: React.ReactNode;
  contentContainerStyle?: object;
  scroll?: boolean;
}

const AppWrapper: FC<IWrapper> = ({
  children,
  contentContainerStyle,
  scroll = true,
}) => {
  const Container: ElementType = scroll ? KeyboardAwareScrollView : View;

  const containerProps = scroll
    ? {
        contentContainerStyle: [styles.scrollContent, contentContainerStyle],
        keyboardShouldPersistTaps: 'handled',
        scrollEnabled: true,
      }
    : {
        style: [styles.nonScrollContent, contentContainerStyle],
      };

  return (
    <ImageBackground
      source={images.main.background}
      style={styles.background}
      resizeMode="cover">
      <Container {...containerProps}>{children}</Container>
    </ImageBackground>
  );
};

export default AppWrapper;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    padding: '5%',
    paddingBottom: 100,
    alignItems: 'center',
    // backgroundColor: 'green',
  },
  nonScrollContent: {
    flex: 1,
    padding: '5%',
    alignItems: 'center',
  },
});
