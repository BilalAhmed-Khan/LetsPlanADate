import React, { useState } from 'react';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import GenderCard from '../../Components/GenderCard';
import { View } from 'react-native';
import PreciseRangeSlider from '../../Components/AgeSlider';
import { vh } from '../../Utils/helpers';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { GenderPreferencePopup } from '../../Components/Popups/GenderPreferencePopup';
import { genderPreferenceOptions } from '../../Utils/data';

const GenderPreference = () => {
  const [selectedGender, setSelectedGender] = useState<
    'man' | 'woman' | 'nonbinary' | null
  >(null);

  const [selectedFilter, setSelectedFilter] = useState(false)
  const [selectedFilterValue, setSelectedFilterValue] = useState('')

  return (
    <>
      <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
        <Header
          heading="What’s Your Gender Preference"
          headingSize={28}
          subheading="You can choose more than one option and can change anytime"
        />

        <View>
          <GenderCard
            selectedGender={selectedGender}
            onSelect={setSelectedGender}
            showCheckboxWhenSelected={true}
            useCheckboxOnly={true}
          />
        </View>
        <View style={{ marginRight: vh * 13, marginBottom: vh }}>
          <Header heading="Age preference" headingSize={28} showRequired />
        </View>
        <PreciseRangeSlider />
        <Button
          text="Next"
          onPress={() => {
            if (selectedGender) {
              if (selectedGender === 'nonbinary') setSelectedFilter(true)
              else navigate('PrimaryLocation');
            }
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
        onNext={() => {
          setSelectedFilter(false)
          navigate('PrimaryLocation')
        }}
      />
    </>
  );
};

export default GenderPreference;
