import {useCallback, useEffect, useRef, useState} from 'react';
import {Platform, PermissionsAndroid} from 'react-native';
import AudioRecorderPlayer, {
  AudioEncoderAndroidType,
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  OutputFormatAndroidType,
} from 'react-native-audio-recorder-player';
import RNFS from 'react-native-fs';
import TrackPlayer, {Capability, Event, State} from 'react-native-track-player';

const audioRecorderPlayer = new AudioRecorderPlayer();

const audioSet = Platform.select({
  ios: {
    AVFormatIDKeyIOS: AVEncodingOption.aac,
    AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
    AVNumberOfChannelsKeyIOS: 2,
  },
  android: {
    AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
    OutputFormatAndroid: OutputFormatAndroidType.MPEG_4,
  },
});

type Track = {
  id: string;
  url: string;
  title: string;
  artist: string;
};

type AudioRecorderState = {
  isRecording: boolean;
  recordSecs: number;
  recordTime: string;
  currentTrack: Track | null;
  isPlaying: boolean;
  playPositionMs: number;
  playDurationMs: number;
};

const useAudio = () => {
  const [state, setState] = useState<AudioRecorderState>({
    isRecording: false,
    recordSecs: 0,
    recordTime: '00:00:00',
    currentTrack: null,
    isPlaying: false,
    playPositionMs: 0,
    playDurationMs: 0,
  });

  const recorderState = useRef({
    isRecording: false,
    currentPath: null as string | null,
  });

  // Setup TrackPlayer once
  useEffect(() => {
    const setupPlayer = async () => {
      try {
        // If TrackPlayer is already initialized, this will not throw
        await TrackPlayer.getCurrentTrack();
      } catch {
        // Not initialized yet – proceed to setup
        try {
          await TrackPlayer.setupPlayer();
        } catch (e: any) {
          // Ignore double-initialization error
          const msg = String(e?.message || e);
          if (!msg.includes('already been initialized')) {
            throw e;
          }
        }
      }

      // Update options safely
      await TrackPlayer.updateOptions({
        capabilities: [Capability.Play, Capability.Pause, Capability.Stop],
      });
    };
    setupPlayer();

    // 🔴 Add listeners
    const playbackStateListener = TrackPlayer.addEventListener(
      Event.PlaybackState,
      ({state: tpState}) => {
        if (tpState === State.Playing) {
          setState(prev => ({...prev, isPlaying: true}));
        } else if (tpState === State.Paused) {
          setState(prev => ({...prev, isPlaying: false}));
        } else if (tpState === State.Stopped) {
          setState(prev => ({...prev, isPlaying: false, playPositionMs: 0}));
        }
      },
    );

    const playbackTrackChanged = TrackPlayer.addEventListener(
      Event.PlaybackTrackChanged,
      async data => {
        if (data.nextTrack == null) {
          // Playback ended
          setState(prev => ({...prev, isPlaying: false, playPositionMs: 0}));
        }
      },
    );

    const playbackProgress = TrackPlayer.addEventListener(
      Event.PlaybackProgressUpdated,
      ({position, duration}) => {
        setState(prev => ({
          ...prev,
          playPositionMs: position * 1000, // convert to ms
          playDurationMs: duration * 1000,
        }));
      },
    );

    return () => {
      playbackStateListener.remove();
      playbackTrackChanged.remove();
      playbackProgress.remove();
      TrackPlayer.reset();
    };
  }, []);

  // Cleanup for recorder
  useEffect(() => {
    return () => {
      if (recorderState.current.isRecording) {
        audioRecorderPlayer.stopRecorder().catch(() => {});
        audioRecorderPlayer.removeRecordBackListener();
      }
    };
  }, []);

  // 🎙 Start Recording
  const onStartRecord = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.warn('Microphone permission denied');
          return;
        }
      }

      if (recorderState.current.isRecording) {
        await audioRecorderPlayer.stopRecorder().catch(() => {});
        audioRecorderPlayer.removeRecordBackListener();
      }

      const fileName = `recording${Date.now()}`;
      const path = Platform.select({
        ios: `${fileName}.m4a`,
        android: `${RNFS.DocumentDirectoryPath}/${fileName}.m4a`,
      }) as string;

      await audioRecorderPlayer.startRecorder(path, audioSet);
      recorderState.current.currentPath = path;

      audioRecorderPlayer.addRecordBackListener(e => {
        setState(prev => ({
          ...prev,
          isRecording: true,
          recordSecs: e.currentPosition,
          recordTime: audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)),
        }));
      });

      recorderState.current.isRecording = true;
      setState(prev => ({...prev, isRecording: true}));
    } catch (error) {
      console.error('Failed to start recording:', error);
      recorderState.current.isRecording = false;
    }
  };

  // 🛑 Stop Recording
  const onStopRecord = async (cb: (track: any) => void) => {
    try {
      if (!recorderState.current.isRecording) return null;

      const result = await audioRecorderPlayer.stopRecorder().catch(() => null);
      audioRecorderPlayer.removeRecordBackListener();

      recorderState.current.isRecording = false;
      recorderState.current.currentPath = null;

      if (!result) return null;

      const track: Track = {
        id: `recorded-audio-${Date.now()}`,
        url: `file://${result}`,
        title: 'Recorded Audio',
        artist: 'User Recording',
      };

      setState(prev => ({...prev, isRecording: false, currentTrack: track}));

      cb({
        name: `${track.title}.m4a`,
        uri: `file://${result}`,
        type: 'audio/m4a',
      });

      return track;
    } catch (error) {
      console.error('Failed to stop recording:', error);
      return null;
    }
  };

  // ▶️ Play
  const onStartPlay = async (track: Track) => {
    try {
      if (!track?.url) return;

      await TrackPlayer.reset();
      await TrackPlayer.add({
        id: track.id,
        url: track.url,
        title: track.title,
        artist: track.artist,
      });

      await TrackPlayer.play();
      setState(prev => ({...prev, isPlaying: true, currentTrack: track}));
    } catch (error) {
      console.error('Failed to start playback:', error);
    }
  };

  const onPausePlay = useCallback(async () => {
    try {
      await TrackPlayer.pause();
      setState(prev => ({...prev, isPlaying: false}));
    } catch {}
  }, []);

  const onStopPlay = useCallback(async () => {
    try {
      await TrackPlayer.stop();
      setState(prev => ({...prev, isPlaying: false, playPositionMs: 0}));
    } catch {}
  }, []);

  const discardRecording = async (cb: () => void) => {
    try {
      if (recorderState.current.isRecording) {
        await audioRecorderPlayer.stopRecorder().catch(() => {});
        audioRecorderPlayer.removeRecordBackListener();
      }
      await TrackPlayer.reset();
    } catch {}
    recorderState.current.isRecording = false;
    setState({
      isRecording: false,
      recordSecs: 0,
      recordTime: '00:00:00',
      currentTrack: null,
      isPlaying: false,
      playPositionMs: 0,
      playDurationMs: 0,
    });
    cb?.();
  };

  return {
    state,
    onStartRecord,
    onStopRecord,
    onStartPlay,
    onPausePlay,
    onStopPlay,
    discardRecording,
  };
};

export default useAudio;
