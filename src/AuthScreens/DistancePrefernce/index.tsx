import { View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import DistanceSlider from '../../Components/DistanceSlider';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import { useState } from 'react';

const DistancePrefernce = () => {

  const [distance, setDistance] = useState(10);

  const [updateProfile, { isLoading }] = useUpdateProfileMutation()

  const saveDistancePrefernce = async () => {
    const response = await updateProfile({ 'preferences': { 'distance_max_km': distance } })
    console.log('DateofBirth response: ', response);

    if (response?.data?.status) {
      navigate('AboutMe');
    }
  }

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
        <DistanceSlider distance={distance} setDistance={setDistance} />
      </View>
      <Button
        text="Next"
        isLoading={isLoading}
        onPress={saveDistancePrefernce}
      />
    </AppWrapper>
  );
};
export default DistancePrefernce;
