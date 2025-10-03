import React, { FC, memo, useEffect, useState } from 'react';
import {
  View,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { styles } from './styles';
import TrackPlayer, {
  useProgress,
  usePlaybackState,
  Event,
  useTrackPlayerEvents,
} from 'react-native-track-player';
import Slider from '@react-native-community/slider';
import Row from '../Row';
import { images } from '../../Assets/Images';
import { colors } from '../../Utils/color';

interface IAudioCard {
  style?: StyleProp<ViewStyle>;
  currentTrack: any;
  onPlayPause: () => void;
  onDelete?: () => void;
  onStopPlay: () => void;
}

const AudioCard: FC<IAudioCard> = memo(
  ({ style, currentTrack, onPlayPause, onDelete, onStopPlay }) => {
    const { position, duration } = useProgress();
    const playbackState = usePlaybackState();
    const [isCurrentTrack, setIsCurrentTrack] = useState(false);

    // Check if this card's track is the currently loaded track
    useTrackPlayerEvents([Event.PlaybackTrackChanged], async event => {
      if (event.nextTrack !== null) {
        const track = await TrackPlayer.getTrack(event.nextTrack);
        setIsCurrentTrack(track?.id === currentTrack?.id);
      }
    });

    // console.log('playbackState', playbackState);
    // console.log('currentTrack', currentTrack);

    useEffect(() => {
      const checkCurrentTrack = async () => {
        const trackIndex = await TrackPlayer.getActiveTrackIndex();
        if (trackIndex !== null && trackIndex !== undefined) {
          const track = await TrackPlayer.getTrack(trackIndex);
          setIsCurrentTrack(track?.id === currentTrack?.id);
          console.log('2', track?.id === currentTrack?.id);
        }
      };
      checkCurrentTrack();
    }, [currentTrack]);

    useEffect(() => {
      if (playbackState.state === 'ended') {
        onStopPlay();
      }
    }, [playbackState.state]);

    const formatTime = (sec: number) => {
      const minutes = Math.floor(sec / 60);
      const seconds = Math.floor(sec % 60);
      return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''
        }${seconds}`;
    };

    const handleSeek = async (value: number) => {
      await TrackPlayer.seekTo(value);
    };

    return (
      <View style={styles.container}>
        <Row
          align="center"
          justify="space-between"
          style={[styles.infoview, style]}>
          <TouchableOpacity
            disabled={playbackState?.state === 'buffering'}
            onPress={onPlayPause}
            style={styles.playButton}>
            {playbackState?.state === 'buffering' && isCurrentTrack ? (
              <View style={styles.activityWrapper}>
                <ActivityIndicator size="small" color={'white'} />
              </View>
            ) : (
              <Image
                source={
                  playbackState?.state === 'playing' && isCurrentTrack
                    ? images.icons.pause
                    : images.icons.play
                }
                style={styles.playIcon}
              />
            )}
          </TouchableOpacity>
          <View style={styles.sliderContainer}>
            <Slider
              minimumValue={0}
              maximumValue={duration || 1}
              value={isCurrentTrack ? position : 0}
              onSlidingComplete={handleSeek}
              minimumTrackTintColor={colors.lightBlue}
              maximumTrackTintColor={colors.lightBlue + '30'}
              thumbTintColor={colors.lightBlue}
              disabled={!isCurrentTrack}
            />
          </View>
          {/* <Text size={10} weight="bold" style={styles.time}>
            {isPlaying && isCurrentTrack
              ? formatTime(isCurrentTrack ? position : 0)
              : formatTime(0)}
          </Text> */}
          <View style={{ width: 40 }} />
        </Row>
      </View>
    );
  },
);

export default AudioCard;