import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {vh} from '../../Utils/helpers';
import DistanceSlider from '../../Components/DistanceSlider';
import Button from '../../Components/Button';

const DistancePrefernce = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '25%'}}>
      <View>
        <Header
          heading="Your Distance Preference "
          showRequired
          subheading="Use the slider to set the distance you would like potential matches to be located"
          headingSize={26}
        />
        <DistanceSlider />
      </View>
      <Button text="Next" onPress={() => {}} />
    </AppWrapper>
  );
};
export default DistancePrefernce;
