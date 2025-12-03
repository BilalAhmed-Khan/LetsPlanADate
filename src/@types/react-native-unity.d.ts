declare module '@azesmway/react-native-unity' {
  import { Component } from 'react';
  import { ViewStyle, StyleProp, NativeSyntheticEvent } from 'react-native';

  interface UnityMessage {
    message: string;
  }

  interface UnityViewProps {
    style?: StyleProp<ViewStyle>;
    onUnityMessage?: (event: NativeSyntheticEvent<UnityMessage>) => void;
    onPlayerUnload?: () => void;
    onPlayerQuit?: () => void;
    onPlayerReady?: () => void;
    androidKeepPlayerMounted?: boolean;
    fullScreen?: boolean;
  }

  export default class UnityView extends Component<UnityViewProps> {
    postMessage(gameObject: string, methodName: string, message: string): void;
    unloadUnity(): void;
    pauseUnity(pause: boolean): void;
    resumeUnity(): void;
    windowFocusChanged(hasFocus: boolean): void;
  }
}

