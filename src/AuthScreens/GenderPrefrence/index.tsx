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
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';

type Gender = 'man' | 'woman' | 'non-binary' | 'gender-fluid' | 'non-binary-men' | 'non-binary-woman' | 'pansexual';

const GenderPreference = () => {
  const { t } = useTranslation('onboarding');
  const [selectedGender, setSelectedGender] = useState<
    Gender | null
  >(null);

  const [selectedFilter, setSelectedFilter] = useState(false)
  const [minAge, setMinAge] = useState(25);
  const [maxAge, setMaxAge] = useState(45);

  const [updateProfile, { isLoading }] = useUpdateProfileMutation()

  const saveGenderPreference = async (gender: string) => {
    const payload = {
      "preferences": {
        "gender": gender,
        "age_range_min": minAge,
        "age_range_max": maxAge,
      },
    }
    console.log('saveGenderPreference payload: ', payload);

    const response = await updateProfile(payload)
    console.log('saveGenderPreference response: ', response);

    if (response?.data?.status) {
      navigate('PrimaryLocation')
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
      <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
        <Header
          heading={t('genderPreference.heading')}
          headingSize={28}
          subheading={t('genderPreference.subheading')}
        />

        <View>
          <GenderCard
            selectedGender={selectedGender}
            onSelect={gender => gender === 'nonbinary' ? setSelectedFilter(true) : setSelectedGender(gender)}
            showCheckboxWhenSelected={true}
            useCheckboxOnly={true}
          />
        </View>
        <View style={{ marginRight: vh * 13, marginBottom: vh }}>
          <Header heading={t('genderPreference.agePreference')} headingSize={28} showRequired />
        </View>
        <PreciseRangeSlider minAge={minAge} maxAge={maxAge} setMinAge={setMinAge} setMaxAge={setMaxAge} />
        <Button
          text={t('common.next')}
          isLoading={isLoading}
          onPress={() => {
            if (selectedGender) {
              saveGenderPreference(selectedGender)
            }
          }}
        />
      </AppWrapper>
      <GenderPreferencePopup
        visible={selectedFilter}
        status="correct"
        heading={t('genderPreference.popupHeading')}
        subheading={t('genderPreference.popupSubheading')}
        onClose={() => setSelectedFilter(false)}
        options={genderPreferenceOptions}
        onNext={(gender: Gender) => {
          setSelectedGender(genderPreferences[gender])
          setSelectedFilter(false)
        }}
      />
    </>
  );
};

export default GenderPreference;
