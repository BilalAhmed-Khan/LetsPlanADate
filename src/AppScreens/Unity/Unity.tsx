import React, {useRef, useEffect, useCallback} from 'react';
import UnityView from '@azesmway/react-native-unity';
import {Platform, View} from 'react-native';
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
    return `${RNFS.ExternalStorageDirectoryPath}/Android/data/${ANDROID_PACKAGE}/files/${USER_DATA_FILE}`;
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

const Unity = () => {
  const unityRef = useRef<UnityView>(null);
  const navigation = useNavigation();
  const route = useRoute<UnityRouteProp>();
  const isFocused = useIsFocused();
  const currentUser = useAppSelector(selectUser) as any;

  const userId = String(
    route.params?.currentUserId ??
      currentUser?.id ??
      currentUser?.user_id ??
      '',
  );
  const chatId = String(route.params?.chatId ?? '');

  const sendUserDataToUnity = useCallback(() => {
    if (!userId || !chatId || !unityRef?.current) return;
    const payload = JSON.stringify({user_id: userId, chat_id: chatId});
    unityRef.current.postMessage('GameManager', 'SaveUserData', payload);
  }, [userId, chatId]);

  useEffect(() => {
    if (!userId || !chatId) return;
    saveUserDataToFile(userId, chatId);
  }, [userId, chatId]);

  useEffect(() => {
    if (unityRef?.current && userId && chatId) {
      sendUserDataToUnity();
    }
  }, [userId, chatId, sendUserDataToUnity]);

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
