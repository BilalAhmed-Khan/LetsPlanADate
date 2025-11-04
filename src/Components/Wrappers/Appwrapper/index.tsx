import React, {FC, ElementType} from 'react';
import {ImageBackground, View, StyleSheet, RefreshControl} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {images} from '../../../Assets/Images';
import { heightPixel } from '../../../Utils/helpers';

interface IWrapper {
  children: React.ReactNode;
  contentContainerStyle?: object;
  scroll?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}

const AppWrapper: FC<IWrapper> = ({
  children,
  contentContainerStyle,
  scroll = true,
  refreshing = false,
  onRefresh,
}) => {
  const Container: ElementType = scroll ? KeyboardAwareScrollView : View;

  const containerProps = scroll
    ? {
        contentContainerStyle: [styles.scrollContent, contentContainerStyle],
        keyboardShouldPersistTaps: 'handled',
        scrollEnabled: true,
        refreshControl: (
          <RefreshControl
            refreshing={!!refreshing}
            onRefresh={onRefresh}
          />
        ),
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
    paddingHorizontal: '5%',
    paddingBottom: heightPixel(120),
    alignItems: 'center',
    // backgroundColor: 'green',
  },
  nonScrollContent: {
    flex: 1,
    padding: '5%',
    alignItems: 'center',
  },
});
