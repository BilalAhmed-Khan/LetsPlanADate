import React, {useState} from 'react';
import GenderCard from '../../Components/GenderCard';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import Button from '../../Components/Button';
import {navigate} from '../../Utils/navigation';

const GenderScreen = () => {
  const [selectedGender, setGender] = useState<
    'man' | 'woman' | 'nonbinary' | null
  >(null);

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '25%'}}>
      <Header heading="More About Your Gender" showRequired subheading="" />
      <GenderCard
        selectedGender={selectedGender}
        onSelect={gender => setGender(gender)}
      />
      <Button
        text="Next"
        onPress={() => {
          navigate('DistancePrefernce');
        }}
      />
    </AppWrapper>
  );
};

export default GenderScreen;
