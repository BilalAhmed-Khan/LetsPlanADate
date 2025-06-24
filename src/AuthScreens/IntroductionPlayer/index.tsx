import {Image, TouchableOpacity, View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import styles from './styles';
import {images} from '../../Assets/Images';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import {vh} from '../../Utils/helpers';
import Row from '../../Components/Row';
import {navigate} from '../../Utils/navigation';

const IntroductionPlayer = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '25%'}}>
      <View style={{marginLeft: vh}}>
        <Header
          heading="Voice Introduction"
          subheading="This voice recording can be listened to on your profile"
        />
      </View>
      <TouchableOpacity>
        <View style={styles.buttoncontainer}>
          <Image source={images.icons.recorder} style={styles.recorder} />
        </View>
      </TouchableOpacity>
      <Text size={28} family="JosefinSans" weight="regular" style={styles.text}>
        Record
      </Text>
      <Row>
        <View style={styles.buttoncontainer2}>
          <View style={styles.audioWrapper}>
            <TouchableOpacity>
              <View style={styles.circle}>
                <Image source={images.icons.play} style={styles.play} />
              </View>
            </TouchableOpacity>
            <Image source={images.icons.sound} style={styles.sound} />
          </View>
          <View style={styles.timestampRow}>
            <Text size={12} family="JosefinSans" weight="semibold">
              00:09
            </Text>
            <Text size={12} family="JosefinSans" weight="semibold">
              00:30
            </Text>
          </View>
        </View>
      </Row>
      <Button
        text="Next"
        onPress={() => {
          navigate('GenderPrefrence');
        }}
      />
    </AppWrapper>
  );
};
export default IntroductionPlayer;
