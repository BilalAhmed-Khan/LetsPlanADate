import React, {useState} from 'react';
import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import Row from '../../Components/Row';
import ToggleSwitch from 'toggle-switch-react-native';
import {colors} from '../../Utils/color';

const HideProfile = () => {
  const [isProfileHidden, setIsProfileHidden] = useState(false);

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}} scroll>
      <View>
        <Header heading="Hide Profile" headingSize={20} weight="semibold" />
      </View>
      <View style={styles.container}>
        <Row style={{width: '100%'}} align="flex-start">
          <Text
            family="PlusJakartaSans"
            size={14}
            style={{textAlign: 'left', lineHeight: 22, width: '88%'}}>
            Your profile can be hidden from the search and dashboard unless you
            like another member’s profile first.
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

export default HideProfile;
