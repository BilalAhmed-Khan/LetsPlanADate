import React, {useRef, useEffect, useCallback, useState} from 'react';
import UnityView from '@azesmway/react-native-unity';
import {
  ActivityIndicator,
  InteractionManager,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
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

/** Path the Unity game reads for user data (Android: app external files; iOS: Documents) */
const ANDROID_PACKAGE = 'com.blitzapp.letsplanadate';
const USER_DATA_FILE = 'userData.json';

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

  console.log('[Unity] ========== SAVING USER DATA ==========');
  console.log('[Unity] user_id:', userId);
  console.log('[Unity] chat_id:', chatId);
  console.log('[Unity] File path:', path);
  console.log('[Unity] Data to save:', json);

  try {
    await ensureDirForFile(path);
    await RNFS.writeFile(path, json, 'utf8');
    console.log('[Unity] ✅ SUCCESS: userData.json saved successfully!');

    // Verify the file was written by reading it back
    const savedContent = await RNFS.readFile(path, 'utf8');
    console.log('[Unity] ✅ VERIFIED: File content:', savedContent);
  } catch (e) {
    console.warn('[Unity] ❌ ERROR: Could not write userData.json to', path, e);
  }
  console.log('[Unity] ==========================================');
}

/** Staggered delays so GameManager exists before UnitySendMessage (avoids first-open crash in release). */
const POST_MESSAGE_DELAYS_MS = [600, 1800, 3500];

type UnityRouteProp = RouteProp<GeneralParamList, 'Unity'>;

const Unity = () => {
  const unityRef = useRef<UnityView>(null);
  const navigation = useNavigation();
  const route = useRoute<UnityRouteProp>();
  const isFocused = useIsFocused();
  const currentUser = useAppSelector(selectUser) as any;
  const [userDataReady, setUserDataReady] = useState(false);

  const userId = String(
    route.params?.currentUserId ??
      currentUser?.id ??
      currentUser?.user_id ??
      '',
  );
  const chatId = String(route.params?.chatId ?? '');

  const sendUserDataToUnity = useCallback(() => {
    if (!userId || !chatId || !unityRef?.current) {
      console.log(
        '[Unity] ⚠️ Cannot send to Unity - missing:',
        !userId ? 'userId' : '',
        !chatId ? 'chatId' : '',
        !unityRef?.current ? 'unityRef' : '',
      );
      return;
    }
    const payload = JSON.stringify({user_id: userId, chat_id: chatId});
    console.log('[Unity] 📤 SENDING TO UNITY via postMessage:');
    console.log('[Unity] GameObject: GameManager');
    console.log('[Unity] Method: SaveUserData');
    console.log('[Unity] Payload:', payload);
    unityRef.current.postMessage('GameManager', 'SaveUserData', payload);
  }, [userId, chatId]);

  useEffect(() => {
    console.log(
      '[Unity] useEffect triggered - userId:',
      userId,
      'chatId:',
      chatId,
    );
    if (!userId || !chatId) {
      console.log(
        '[Unity] ⚠️ Missing data - userId or chatId is empty, skipping save',
      );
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
  }, [userId, chatId]);

  useEffect(() => {
    if (
      !isFocused ||
      !userDataReady ||
      !userId ||
      !chatId
    ) {
      return;
    }

    const timeouts: ReturnType<typeof setTimeout>[] = [];
    const interactionHandle = InteractionManager.runAfterInteractions(() => {
      for (const ms of POST_MESSAGE_DELAYS_MS) {
        timeouts.push(
          setTimeout(() => {
            sendUserDataToUnity();
          }, ms),
        );
      }
    });

    return () => {
      interactionHandle.cancel();
      timeouts.forEach(clearTimeout);
    };
  }, [isFocused, userDataReady, userId, chatId, sendUserDataToUnity]);

  useEffect(() => {
    if (!userDataReady || !unityRef.current) {
      return;
    }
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
          ref={unityRef}
          style={styles.unity}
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
