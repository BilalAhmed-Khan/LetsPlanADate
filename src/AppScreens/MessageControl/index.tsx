import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import ToggleSwitch from 'toggle-switch-react-native';
import {useState} from 'react';

const MessageControl = () => {
  const [isProfileHidden, setIsProfileHidden] = useState(false);
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}} scroll>
      <View>
        <Header heading="Message Control" headingSize={20} weight="semibold" />
      </View>
      <View style={styles.container}>
        <Row style={{width: '100%'}}>
          <Text
            family="PlusJakartaSans"
            size={14}
            style={{textAlign: 'left', lineHeight: 25, width: '80%'}}>
            Standard users can configure their account to receive messages only
            from users they message first, giving them full control over
            incoming communication.
          </Text>
          <ToggleSwitch
            isOn={isProfileHidden}
            onColor="#413EC1"
            offColor="#C0C0C0"
            size="medium"
            onToggle={isOn => {
              setIsProfileHidden(isOn);
              console.log('changed to : ', isOn);
            }}
          />
        </Row>
      </View>
    </AppWrapper>
  );
};
export default MessageControl;
