import React, {FC, useRef, useEffect} from 'react';
import {StatusBar, View, StyleSheet} from 'react-native';
import UnityView from '@azesmway/react-native-unity';

import Header from '../../Components/Header';
import {GeneralScreenProps} from '../../Interfaces';

interface IMessage {
  gameObject: string;
  methodName: string;
  message: string;
}

const UnityGame: FC<GeneralScreenProps<'UnityGame'>> = ({route}) => {
  const {chatId, otherUserId, currentUserId} = route?.params ?? {};
  const unityRef = useRef<UnityView>(null);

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

  return (
    <View style={localStyles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* Header */}
      <View style={localStyles.header}>
        <Header
          heading="Play Game"
          headingSize={24}
          weight="bold"
          family="PlusJakartaSans"
          backIcon
        />
      </View>

      {/* Unity View Content */}
      <View style={localStyles.unityContainer}>
        <UnityView
          ref={unityRef}
          style={localStyles.unityView}
          onUnityMessage={result => {
            console.log('onUnityMessage', result.nativeEvent.message);
          }}
        />
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 10,
    zIndex: 1,
  },
  unityContainer: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  unityView: {
    flex: 1,
  },
});

export default UnityGame;
