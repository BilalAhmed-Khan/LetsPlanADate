import { Image, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { vh } from '../../Utils/helpers';
import Header from '../../Components/Header';
import styles from './styles';
import { images } from '../../Assets/Images';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import useAudio from '../../Hooks/useAudio';

const VoiceRecorder = ({ navigation }) => {
  const { state, onStartRecord, onStopRecord, discardRecording } = useAudio();
  const [elapsedSec, setElapsedSec] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => state.currentTrack && (
        <TouchableOpacity
          style={styles.skip_button}
          onPress={discardRecording}>
          <Text
            size={16}
            weight="medium"
            family="JosefinSans"
            style={styles.skip_text}>
            Discard
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, state.currentTrack]);

  useEffect(() => {
    if (state.isRecording) {
      if (intervalRef.current) clearInterval(intervalRef.current as any);
      intervalRef.current = setInterval(() => {
        setElapsedSec(prev => prev + 100); // increment by 100ms
      }, 100); // update every 100ms
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current as any);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current as any);
        intervalRef.current = null;
      }
    };
  }, [state.isRecording]);

  const formatTime = (totalMilliseconds: number) => {
    const minutes = Math.floor(totalMilliseconds / 60000)
      .toString()
      .padStart(2, '0');
    const seconds = Math.floor((totalMilliseconds % 60000) / 1000)
      .toString()
      .padStart(2, '0');
    const milliseconds = Math.floor((totalMilliseconds % 1000) / 10) // 2-digit ms
      .toString()
      .padStart(2, '0');

    return `${minutes}:${seconds}:${milliseconds}`;
  };

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ marginLeft: vh }}>
        <Header
          heading="Voice Introduction"
          subheading="This voice recording can be listened to on your profile"
        />
      </View>
      <TouchableOpacity
        onPress={async () => {
          if (state.isRecording) {
            await onStopRecord(() => ({} as any));
          } else {
            setElapsedSec(0);
            await onStartRecord();
          }
        }}>
        <View style={styles.buttoncontainer}>
          <Image source={images.icons.recorder} style={styles.recorder} />
        </View>
      </TouchableOpacity>
      {state.currentTrack || state.isRecording ? (
        <Text
          size={28}
          family="JosefinSans"
          weight="regular"
          style={styles.text}>
          {state.isRecording
            ? formatTime(elapsedSec)
            : state.recordTime
              ? state.recordTime
              : '00:00:00'}
        </Text>
      ) : (
        <Text
          size={28}
          family="JosefinSans"
          weight="regular"
          style={styles.recordText}>
          {'Record'}
        </Text>
      )}
      <Button
        text={'Next'}
        disabled={!state.isRecording && !state.currentTrack}
        onPress={async () => {
          if (state.isRecording) {
            const track = await onStopRecord(() => ({} as any));
            if (track) {
              navigate('IntroductionPlayer', { track });
              return;
            }
          } else if (state.currentTrack) {
            navigate('IntroductionPlayer', { track: state.currentTrack });
            return;
          }
        }}
      />
    </AppWrapper>
  );
};

export default VoiceRecorder;
