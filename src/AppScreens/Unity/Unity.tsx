import React, {useRef, useEffect} from 'react';
import UnityView from '@azesmway/react-native-unity';
import {View} from 'react-native';
import {useIsFocused, useNavigation} from '@react-navigation/native';

interface IMessage {
  gameObject: string;
  methodName: string;
  message: string;
}

const Unity = () => {
  const unityRef = useRef<UnityView>(null);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (unityRef?.current) {
      const message: IMessage = {
        gameObject: 'gameObject',
        methodName: 'methodName',
        message: 'message',
      };
      unityRef.current.postMessage(
        message.gameObject,
        message.methodName,
        message.message,
      );
    }
  }, []);

  useEffect(() => {
    if (unityRef?.current) {
      unityRef?.current?.windowFocusChanged(isFocused);
    }
  }, [isFocused, unityRef]);

  return (
    <View style={{flex: 1}}>
      {isFocused && (
        <UnityView
          ref={unityRef}
          style={{flex: 1}}
          onUnityMessage={(result: {nativeEvent: {message: any}}) => {
            console.log('onUnityMessage', result.nativeEvent.message);
            if (result.nativeEvent.message === 'GoBack') {
              navigation.goBack();
            }
          }}
        />
      )}
    </View>
  );
};

export default Unity;
