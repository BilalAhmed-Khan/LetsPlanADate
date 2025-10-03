import React, { useState } from 'react';
import GenderCard from '../../Components/GenderCard';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { GenderPreferencePopup } from '../../Components/Popups/GenderPreferencePopup';
import { genderPreferenceOptions } from '../../Utils/data';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';

type Gender = 'man' | 'woman' | 'non-binary' | 'gender-fluid' | 'non-binary-men' | 'non-binary-woman' | 'pansexual';

const GenderScreen = () => {
  const [selectedGender, setGender] = useState<
    Gender | null
  >(null);

  const [selectedFilter, setSelectedFilter] = useState(false)

  const [updateProfile, { isLoading }] = useUpdateProfileMutation()

  const saveGender = async (gender: string) => {
    const response = await updateProfile({ gender: gender })
    console.log('DateofBirth response: ', response);

    if (response?.data?.status) {
      navigate('DistancePrefernce')
    }
  }

  const genderPreferences = {
    'Gender fluid': 'gender-fluid',
    'Non binary men': 'non-binary-men',
    'Non binary women': 'non-binary-woman',
    'Pansexual': 'pansexual',
  };

  return (
    <>
      <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
        <Header heading="What's Your Gender?" showRequired headingSize={28} />
        <GenderCard
          selectedGender={selectedGender}
          onSelect={gender => gender === 'nonbinary' ? setSelectedFilter(true) : setGender(gender)}
        />
        <Button
          isLoading={isLoading}
          text="Next"
          onPress={() => {
            if (selectedGender) {
              saveGender(selectedGender)
            } else {
              Toast.show({
                text2: 'Please select a gender to proceed!',
                type: 'info'

              })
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
        onSelect={(gender: Gender) => {
          setGender(genderPreferences[gender])
          setSelectedFilter(false)
        }}
      />
    </>
  );
};

export default GenderScreen;
