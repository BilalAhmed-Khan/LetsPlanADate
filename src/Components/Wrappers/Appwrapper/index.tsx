import React, {FC} from 'react';
import {ImageBackground} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {images} from '../../../Assets/Images';

interface IWrapper {
  children: React.ReactNode;
  contentContainerStyle: object;
}

const AppWrapper: FC<IWrapper> = ({children, contentContainerStyle}) => {
  return (
    <ImageBackground source={images.main.background} style={{flex: 1}}>
      <KeyboardAwareScrollView
        contentContainerStyle={[
          {padding: '5%', alignItems: 'center'},
          contentContainerStyle,
        ]}>
        {children}
      </KeyboardAwareScrollView>
    </ImageBackground>
  );
};

export default AppWrapper;
