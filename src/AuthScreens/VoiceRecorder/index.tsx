import { Image, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { vh } from '../../Utils/helpers';
import Header from '../../Components/Header';
import styles from './styles';
import { images } from '../../Assets/Images';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import useAudio from '../../Hooks/useAudio';
import AudioCard from '../../Components/AudioCard';
import Row from '../../Components/Row';
import { useProgress } from 'react-native-track-player';
import { useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

const VoiceRecorder = ({ navigation }) => {
  const { t } = useTranslation('onboarding');
  const route = useRoute<any>();
  const returnTo = route?.params?.returnTo;
  const { state, onStartRecord, onStopRecord, onStartPlay, onPausePlay, discardRecording } = useAudio();
  const { position, duration } = useProgress();
  const [elapsedSec, setElapsedSec] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => state.currentTrack && (
        <TouchableOpacity
          style={styles.skip_button}
          onPress={() => discardRecording(() => {})}>
          <Text
            size={16}
            weight="medium"
            family="JosefinSans"
            style={styles.skip_text}>
            {t('voiceIntroduction.discard')}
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

  // Format time for audio player (MM:SS format)
  const formatAudioTime = (totalMilliseconds: number) => {
    const total = Math.max(0, Math.floor(totalMilliseconds / 1000));
    const minutes = Math.floor(total / 60).toString().padStart(2, '0');
    const seconds = (total % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  // Calculate left timestamp (progress) for audio player
  const leftTimestamp = useMemo(() => {
    if (state.currentTrack) {
      // Use position from useProgress (in seconds) - this updates in real-time
      return formatAudioTime((position || 0) * 1000);
    }
    return '00:00';
  }, [state.currentTrack, position]);

  // Calculate right timestamp (total duration) for audio player
  const rightTimestamp = useMemo(() => {
    if (state.currentTrack) {
      // Use duration from useProgress (in seconds) if available
      // Otherwise use recordSecs (final recording duration in ms)
      if (duration && duration > 0) {
        return formatAudioTime(duration * 1000);
      } else if (state.recordSecs > 0) {
        return formatAudioTime(state.recordSecs);
      }
    }
    return '00:00';
  }, [state.currentTrack, duration, state.recordSecs]);

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ marginLeft: vh }}>
        <Header
          heading={t('voiceIntroduction.heading')}
          subheading={t('voiceIntroduction.subheading')}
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
      {state.isRecording ? (
        <Text
          size={28}
          family="JosefinSans"
          weight="regular"
          style={styles.text}>
          {formatTime(elapsedSec)}
        </Text>
      ) : state.currentTrack ? (
        <Row>
          <View style={styles.buttoncontainer2}>
            <AudioCard
              currentTrack={state.currentTrack}
              onPlayPause={async () => {
                if (!state.currentTrack) return;
                if (state.isPlaying) {
                  await onPausePlay();
                } else {
                  await onStartPlay(state.currentTrack);
                }
              }}
              onStopPlay={async () => {
                await onPausePlay();
              }}
            />
            <View style={styles.timestampRow}>
              <Text size={12} family="JosefinSans" weight="semibold">
                {leftTimestamp}
              </Text>
              <Text size={12} family="JosefinSans" weight="semibold">
                {rightTimestamp}
              </Text>
            </View>
          </View>
        </Row>
      ) : (
        <Text
          size={28}
          family="JosefinSans"
          weight="regular"
          style={styles.recordText}>
          {t('voiceIntroduction.record')}
        </Text>
      )}
      <Button
        text={t('common.next')}
        disabled={!state.isRecording && !state.currentTrack}
        onPress={async () => {
          if (state.isRecording) {
            const track = await onStopRecord(() => ({} as any));
            if (track) {
              navigate('IntroductionPlayer', { track, returnTo });
              return;
            }
          } else if (state.currentTrack) {
            navigate('IntroductionPlayer', { track: state.currentTrack, returnTo });
            return;
          }
        }}
      />
    </AppWrapper>
  );
};

export default VoiceRecorder;
