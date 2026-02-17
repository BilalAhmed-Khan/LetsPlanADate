import { Image, View, Animated, Easing, TouchableOpacity } from 'react-native';
import React, { useEffect, useMemo, useRef } from 'react';
import { useRoute } from '@react-navigation/native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import styles from './styles';
import { images } from '../../Assets/Images';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { vh } from '../../Utils/helpers';
import Row from '../../Components/Row';
import { goBack, navigate } from '../../Utils/navigation';
import useAudio from '../../Hooks/useAudio';
import AudioCard from '../../Components/AudioCard';
import { useUpdateProfileMediaMutation } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';

const IntroductionPlayer = ({ navigation }) => {
  const { t } = useTranslation('onboarding');
  const route = useRoute<any>();
  const passedTrack = route?.params?.track;
  const returnTo = route?.params?.returnTo;
  const { state, onStartPlay, onPausePlay, discardRecording } = useAudio();
  const bars = useRef(new Array(30).fill(0).map(() => new Animated.Value(0))).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={styles.skip_button}
          onPress={() => {
            discardRecording(goBack)
          }}>
          <Text
            size={16}
            weight="medium"
            family="JosefinSans"
            style={styles.skip_text}>
            {t('voiceIntroduction.recordAgain')}
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, state.currentTrack]);

  const format = (sec: number) => {
    const total = Math.max(0, Math.floor(sec));
    const minutes = Math.floor(total / 60).toString().padStart(2, '0');
    const seconds = (total % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  useEffect(() => {
    const animateBars = () => {
      const animations = bars.map(bar =>
        Animated.sequence([
          Animated.timing(bar, {
            toValue: Math.random(),
            duration: 300,
            easing: Easing.inOut(Easing.elastic(1)),
            useNativeDriver: false,
          }),
          Animated.timing(bar, {
            toValue: Math.random(),
            duration: 300,
            easing: Easing.inOut(Easing.elastic(1)),
            useNativeDriver: false,
          }),
        ]),
      );
      return Animated.stagger(50, animations);
    };

    if (state.isPlaying) {
      loopRef.current = Animated.loop(animateBars());
      loopRef.current.start();
    } else if (loopRef.current) {
      loopRef.current.stop();
      loopRef.current = null;
    }

    return () => {
      if (loopRef.current) {
        loopRef.current.stop();
        loopRef.current = null;
      }
    };
  }, [state.isPlaying, bars]);

  const left = useMemo(() => format(state.playPositionMs / 1000), [state.playPositionMs]);
  const right = useMemo(() => format(state.playDurationMs / 1000), [state.playDurationMs]);

  const [updateProfileMedia, { isLoading }] = useUpdateProfileMediaMutation()

  const uploadIntroduction = async () => {
    if (!passedTrack) return;

    const payload = new FormData();
    payload.append('audio', {
      name: `${passedTrack?.title || 'introduction'}.m4a`,
      uri: passedTrack?.url,
      type: 'audio/m4a',
    } as any);

    console.log('audio payload: ', payload);
    console.log('passedTrack: ', passedTrack);
    console.log('state.currentTrack: ', state.currentTrack);

    const response = await updateProfileMedia(payload);

    if (response?.data?.status) {
      if (returnTo) {
        // Navigate back to the screen specified in returnTo (e.g., EditProfile)
        navigate(returnTo as any);
      } else {
        // Default behavior for auth flow
        navigate('GenderPrefrence');
      }
    }
  };




  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ marginLeft: vh }}>
        <Header
          heading={t('voiceIntroduction.heading')}
          subheading={t('voiceIntroduction.subheading')}
        />
      </View>
      <View style={{ alignSelf: 'center' }}>
        <View style={styles.buttoncontainer}>
          <Image source={images.icons.recorder} style={styles.recorder} />
        </View>
      </View>
      <Text size={28} family="JosefinSans" weight="regular" style={styles.text}>
        {t('voiceIntroduction.record')}
      </Text>
      <Row>
        <View style={styles.buttoncontainer2}>
          <AudioCard
            currentTrack={passedTrack || state.currentTrack!}
            onPlayPause={async () => {
              if (!passedTrack && !state.currentTrack) return;
              if (state.isPlaying) {
                await onPausePlay();
              } else {
                await onStartPlay(passedTrack || state.currentTrack!);
              }
            }}
            onStopPlay={async () => {
              await onPausePlay();
            }}
          />
          <View style={styles.timestampRow}>
            <Text size={12} family="JosefinSans" weight="semibold">
              {left}
            </Text>
            <Text size={12} family="JosefinSans" weight="semibold">
              {right}
            </Text>
          </View>
        </View>
      </Row>
      <Button
        text={t('common.next')}
        isLoading={isLoading}
        onPress={uploadIntroduction}
      />
    </AppWrapper>
  );
};

export default IntroductionPlayer;
