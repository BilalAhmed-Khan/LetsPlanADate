import React, { useState } from 'react';
import GenderCard from '../../Components/GenderCard';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { GenderPreferencePopup } from '../../Components/Popups/GenderPreferencePopup';
import { genderPreferenceOptions } from '../../Utils/data';

const GenderScreen = () => {
  const [selectedGender, setGender] = useState<
    'man' | 'woman' | 'nonbinary' | null
  >(null);

  const [selectedFilter, setSelectedFilter] = useState(false)

  return (
    <>
      <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
        <Header heading="What's Your Gender?" showRequired headingSize={28} />
        <GenderCard
          selectedGender={selectedGender}
          onSelect={gender => setGender(gender)}
        />
        <Button
          text="Next"
          onPress={() => {
            setSelectedFilter(true)
            // navigate('DistancePrefernce');
          }}
        />
      </AppWrapper>
      <GenderPreferencePopup
        visible={selectedFilter}
        status="correct"
        heading={'Add More about gender preference'}
        subheading="James Harper has been unmatched successfully!"
        onClose={() => setSelectedFilter(false)}
        options={genderPreferenceOptions}
        onNext={()=> navigate('DistancePrefernce')}
      />
    </>
  );
};

export default GenderScreen;
