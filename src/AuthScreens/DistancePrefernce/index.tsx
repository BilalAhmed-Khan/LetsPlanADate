import { View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { vh } from '../../Utils/helpers';
import DistanceSlider from '../../Components/DistanceSlider';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';

const DistancePrefernce = () => {
  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ width: '100%' }}>
        <Header
          heading="Your Distance Preference "
          showRequired
          subheading="Use the slider to set the distance you would like potential matches to be located"
          subheadingSize={16}
          headingSize={26}
        />
        <DistanceSlider />
      </View>
      <Button
        text="Next"
        onPress={() => {
          navigate('AboutMe');
        }}
      />
    </AppWrapper>
  );
};
export default DistancePrefernce;
