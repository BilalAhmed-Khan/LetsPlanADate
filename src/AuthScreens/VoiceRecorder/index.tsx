import {Image, TouchableOpacity, View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {vh} from '../../Utils/helpers';
import Header from '../../Components/Header';
import styles from './styles';
import {images} from '../../Assets/Images';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import {navigate} from '../../Utils/navigation';

const VoiceRecorder = () => {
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
        00:01:34
      </Text>
      <Button
        text="Next"
        onPress={() => {
          navigate('IntroductionPlayer');
        }}
      />
    </AppWrapper>
  );
};
export default VoiceRecorder;
