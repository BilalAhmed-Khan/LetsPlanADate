import React, {useRef, useEffect, useCallback, useState} from 'react';
import UnityView from '@azesmway/react-native-unity';
import {ActivityIndicator, Platform, StyleSheet, View} from 'react-native';
import {
  useIsFocused,
  useNavigation,
  useRoute,
  RouteProp,
} from '@react-navigation/native';
import useAppSelector from '../../Hooks/useAppSelector';
import {selectUser} from '../../Redux/Slice/AuthSlice';
import RNFS from 'react-native-fs';
import type {GeneralParamList} from '../../Interfaces';

const ANDROID_PACKAGE = 'com.blitzapp.letsplanadate';
const USER_DATA_FILE = 'userData.json';
const UNITY_POST_MESSAGE_INTERVAL_MS = 5000;

function getUnityUserDataPath(): string {
  if (Platform.OS === 'android') {
    return `${RNFS.ExternalStorageDirectoryPath}/Android/data/${ANDROID_PACKAGE}/files/MyGameSaves/${USER_DATA_FILE}`;
  }
  return `${RNFS.DocumentDirectoryPath}/${USER_DATA_FILE}`;
}

async function ensureDirForFile(filePath: string): Promise<void> {
  const dir = filePath.replace(/\/[^/]+$/, '');
  const parts = dir.split('/').filter(Boolean);
  if (parts.length === 0) return;
  const isAbsolute = dir.startsWith('/');
  let current = isAbsolute ? `/${parts[0]}` : parts[0];
  for (let i = 1; i < parts.length; i++) {
    current = `${current}/${parts[i]}`;
    try {
      await RNFS.mkdir(current);
    } catch (e: any) {
      if (e?.message?.includes('exists') || e?.code === 'EEXIST') {
        // ignore
      } else {
        throw e;
      }
    }
  }
}

async function saveUserDataToFile(
  userId: string,
  chatId: string,
): Promise<void> {
  const data = {user_id: userId, chat_id: chatId};
  const json = JSON.stringify(data);
  const path = getUnityUserDataPath();
  try {
    await ensureDirForFile(path);
    await RNFS.writeFile(path, json, 'utf8');
  } catch (e) {
    console.warn('[Unity] Could not write userData.json to', path, e);
  }
}

type UnityRouteProp = RouteProp<GeneralParamList, 'Unity'>;

/**
 * On iOS the UnityFramework singleton can only call runEmbeddedWithArgc once
 * per process.  Calling unloadApplication leaves a stale appController that
 * makes the next initUnityModule freeze.  So we NEVER unload — we keep the
 * native player alive for the lifetime of the app and re-attach each time
 * this screen mounts.
 *
 * To "restart" the game we send a postMessage to the Unity game asking it to
 * reload its initial scene.  The Unity project must have an ApiManager
 * GameObject with a public void RestartGame(string msg) method that calls
 * SceneManager.LoadScene(0) (or your start scene).
 */
const Unity = () => {
  const unityRef = useRef<UnityView>(null);
  const navigation = useNavigation();
  const route = useRoute<UnityRouteProp>();
  const isFocused = useIsFocused();
  const currentUser = useAppSelector(selectUser) as any;
  const [userDataReady, setUserDataReady] = useState(false);
  const restartSentRef = useRef(false);

  const userId = String(
    route.params?.currentUserId ??
      currentUser?.id ??
      currentUser?.user_id ??
      '',
  );
  const chatId = String(route.params?.chatId ?? '');
  const unitySessionKey = route.params?.unitySessionKey ?? 0;

  // Reset the restart flag every time a new session key arrives so the first
  // postMessage cycle sends RestartGame again.
  useEffect(() => {
    restartSentRef.current = false;
    console.log(`[Unity] Mounting new session (key=${unitySessionKey})`);
  }, [unitySessionKey]);

  // Write user-data file so the Unity game can read it on startup.
  useEffect(() => {
    if (!userId || !chatId) {
      setUserDataReady(false);
      return;
    }
    let cancelled = false;
    setUserDataReady(false);
    (async () => {
      await saveUserDataToFile(userId, chatId);
      if (!cancelled) {
        setUserDataReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId, chatId, unitySessionKey]);

  // Send user data (and, on the very first call per session, a RestartGame
  // command) into the running Unity player.
  const sendUserDataToUnity = useCallback(() => {
    if (!userId || !chatId || !unityRef.current) return;

    if (!restartSentRef.current) {
      restartSentRef.current = true;
      console.log('[Unity] Sending RestartGame command to Unity');
      unityRef.current.postMessage('ApiManager', 'RestartGame', '');
    }

    const payload = JSON.stringify({user_id: userId, chat_id: chatId});
    unityRef.current.postMessage('ApiManager', 'ShowMessage', payload);
  }, [userId, chatId]);

  // Periodically push data while the screen is focused.
  useEffect(() => {
    if (!isFocused || !userDataReady || !userId || !chatId) return;

    sendUserDataToUnity();
    const id = setInterval(sendUserDataToUnity, UNITY_POST_MESSAGE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [isFocused, userDataReady, userId, chatId, sendUserDataToUnity]);

  // Pause / resume the native Unity player when the screen focus changes.
  useEffect(() => {
    if (!userDataReady || !unityRef.current) return;
    unityRef.current.windowFocusChanged(isFocused);
  }, [isFocused, userDataReady]);

  const showUnity =
    isFocused && userDataReady && Boolean(userId && chatId);
  const showLoading =
    isFocused && Boolean(userId && chatId) && !userDataReady;

  return (
    <View style={styles.container}>
      {showLoading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" />
        </View>
      )}
      {showUnity && (
        <UnityView
          key={`unity-${unitySessionKey}`}
          ref={unityRef}
          style={styles.unity}
          onUnityMessage={(result: {nativeEvent: {message: any}}) => {
            console.log('[Unity] onUnityMessage:', result.nativeEvent.message);
            if (result.nativeEvent.message === 'GoBack') {
              navigation.goBack();
            }
          }}
          onPlayerUnload={() => {
            console.log('[Unity] onPlayerUnload (unexpected on iOS)');
          }}
          onPlayerQuit={() => {
            console.log('[Unity] onPlayerQuit');
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  loading: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unity: {flex: 1},
});

export default Unity;
