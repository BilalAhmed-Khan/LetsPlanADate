import React, {FC, ElementType} from 'react';
import {ImageBackground, View} from 'react-native';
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
        contentContainerStyle: [
          {padding: '5%', alignItems: 'center'},
          contentContainerStyle,
        ],
      }
    : {
        style: [
          {flex: 1, padding: '5%', alignItems: 'center'},
          contentContainerStyle,
        ],
      };

  return (
    <ImageBackground source={images.main.background} style={{flex: 1}}>
      <Container {...containerProps}>{children}</Container>
    </ImageBackground>
  );
};

export default AppWrapper;
