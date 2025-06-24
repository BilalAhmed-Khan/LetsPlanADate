import {Image, TouchableOpacity, View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {vh} from '../../Utils/helpers';
import styles from './styles';
import {images} from '../../Assets/Images';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import {navigate} from '../../Utils/navigation';

const VoiceIntroduction = () => {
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
      <Button
        text="Next"
        onPress={() => {
          navigate('VoiceRecorder');
        }}
      />
    </AppWrapper>
  );
};
export default VoiceIntroduction;
