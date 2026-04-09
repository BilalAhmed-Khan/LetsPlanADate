declare module '@azesmway/react-native-unity' {
  import { Component } from 'react';
  import { ViewStyle } from 'react-native';

  export interface UnityMessageEvent {
    nativeEvent: {
      message: any;
    };
  }

  export interface UnityViewProps {
    style?: ViewStyle;
    onUnityMessage?: (result: UnityMessageEvent) => void;
    onPlayerUnload?: (result: UnityMessageEvent) => void;
    onPlayerQuit?: (result: UnityMessageEvent) => void;
  }

  export default class UnityView extends Component<UnityViewProps> {
    postMessage: (gameObject: string, methodName: string, message: string) => void;
    unloadUnity: () => void;
    pauseUnity: (pause: boolean) => void;
    resumeUnity: () => void;
    windowFocusChanged: (isFocused: boolean) => void;
  }
}
