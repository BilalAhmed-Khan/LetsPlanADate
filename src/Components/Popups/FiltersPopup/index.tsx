import {BlurView} from '@react-native-community/blur';
import React, {FC, useState} from 'react';
import {FlatList, Image, Modal, TouchableOpacity, View} from 'react-native';
import {images} from '../../../Assets/Images';
import {IDialoxgBox, IFiltersPopup} from '../../../Interfaces';
import {colors} from '../../../Utils/color';
import {
  BOTTOMBAR_HEIGHT,
  heightPixel,
  vh,
  vw,
  widthPixel,
} from '../../../Utils/helpers';
import Buttonmodal from '../../Buttonmodal';
import Row from '../../Row';
import Text from '../../Text';
import {styles} from './styles';
import LinearGradient from 'react-native-linear-gradient';
import Button from '../../Button';
import {
  childrenOptions,
  cigarettesSmokingOptions,
  communicationStyleOptions,
  drinkingOptions,
  educationOptions,
  exerciseOptions,
  filtersOptionss,
  hobbiesOptions,
  loveLanguageOptions,
  occupationOptions,
  petsOptions,
  politicalViewsOptions,
  religionOptions,
  ethnicityOptions,
  relationshipTypeOptions,
  languagesSpokenOptions,
  bodyTypeOptions,
  relationshipStatusOptions,
  weedSmokingOptions,
  whatMakesThemOptions,
  zodiacSignOptions,
} from '../../../Utils/data';
import FiltersOption from '../../FiltersOption';
import {FilterValueSelectionPopup} from '../FilterValueSelectionPopup';
import DistanceSliderr from '../../DistanceSliderr';

import PreciseRangeSlider from '../../../Components/AgeSlider';
import AgeBetweenSlider from '../../AgeBetweenSlider';
import { useTranslation } from 'react-i18next';

/** API payload shape for user/search - each filter uses { data: string[] | number[], ran_out?: boolean } or age/location shape */
export interface SearchFiltersPayload {
  gender?: { data: string[] };
  age?: { min: number; max: number };
  location?: { latitude?: number; longitude?: number; distance: number };
  has_children?: { data: string[]; ran_out?: boolean };
  religion?: { data: string[]; ran_out?: boolean };
  education_level?: { data: string[]; ran_out?: boolean };
  do_you_smoke_cigarettes?: { data: string[]; ran_out?: boolean };
  do_you_smoke_week?: { data: string[]; ran_out?: boolean };
  do_you_drink?: { data: string[]; ran_out?: boolean };
  do_you_excercise?: { data: string[]; ran_out?: boolean };
  do_you_have_any_pets?: { data: string[]; ran_out?: boolean };
  communication_style?: { data: string[]; ran_out?: boolean };
  love_language?: { data: string[]; ran_out?: boolean };
  zodiac_sign?: { data: string[]; ran_out?: boolean };
  political_views?: { data: string[]; ran_out?: boolean };
  occupation?: { data: string[]; ran_out?: boolean };
  ethnicity?: { data: string[]; ran_out?: boolean };
  relationship_status?: { data: string[]; ran_out?: boolean };
  body_type?: { data: string[]; ran_out?: boolean };
  height?: { data: number[]; ran_out?: boolean };
  type_of_relationship?: { data: string[]; ran_out?: boolean };
  languages_spoken?: { data: string[]; ran_out?: boolean };
  what_makes_them?: { data: string[]; ran_out?: boolean };
  outdoor_and_sports_hobbies?: { data: string[]; ran_out?: boolean };
  artistic_and_creative_hobbies?: { data: string[]; ran_out?: boolean };
  intellectual_and_educational_hobbies?: { data: string[]; ran_out?: boolean };
  culinary_and_lifestyle_hobbies?: { data: string[]; ran_out?: boolean };
  fitness_and_wellness_hobbies?: { data: string[]; ran_out?: boolean };
  adventure_and_exploration_hobbies?: { data: string[]; ran_out?: boolean };
  technology_and_gaming_hobbies?: { data: string[]; ran_out?: boolean };
  social_and_community_hobbies?: { data: string[]; ran_out?: boolean };
}

/** @deprecated Use SearchFiltersPayload for API. Kept for backward compatibility. */
export type FilterData = SearchFiltersPayload;

interface FiltersPopupProps extends IFiltersPopup {
  onApplyFilters?: (filters: SearchFiltersPayload) => void;
  /** Optional user location for search; if not provided, backend may use session user location */
  userLocation?: { latitude: number; longitude: number };
}

export const FiltersPopup: FC<FiltersPopupProps> = ({
  visible,
  button = [{text: 'Ok', isLoading: false}],
  onClose,
  heading,
  subheading,
  status = 'correct',
  onApplyFilters,
  userLocation,
}) => {
  const [basic, setBasic] = useState<boolean>(true);
  const [advance, setAdvance] = useState<boolean>(false);
  const [selectedFilter, setSelectedFilter] = useState(false);
  const [selectedFilterValue, setSelectedFilterValue] = useState('');

  const [male, setMale] = useState<boolean>(false);
  const [female, setFemale] = useState<boolean>(false);
  const [nonBinary, setNonBinary] = useState(false);

  const [distance, setDistance] = useState(10);
  const [ageMin, setAgeMin] = useState(18);
  const [ageMax, setAgeMax] = useState(65);
  
  // Track if basic filters have been explicitly changed
  const [genderChanged, setGenderChanged] = useState<boolean>(false);
  const [distanceChanged, setDistanceChanged] = useState<boolean>(false);
  const [ageChanged, setAgeChanged] = useState<boolean>(false);
  
  // Advanced filter states
  const [selectedEducation, setSelectedEducation] = useState<string>('');
  const [selectedOccupation, setSelectedOccupation] = useState<string>('');
  const [selectedReligion, setSelectedReligion] = useState<string>('');
  const [selectedPoliticalViews, setSelectedPoliticalViews] = useState<string>('');
  const [selectedDrinking, setSelectedDrinking] = useState<string>('');
  const [selectedSmoking, setSelectedSmoking] = useState<string>('');
  const [selectedWeed, setSelectedWeed] = useState<string>('');
  const [selectedExercise, setSelectedExercise] = useState<string[]>([]);
  const [selectedPets, setSelectedPets] = useState<string[]>([]);
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const [selectedLoveLanguage, setSelectedLoveLanguage] = useState<string[]>([]);
  const [selectedChildren, setSelectedChildren] = useState<string[]>([]);
  const [selectedCommunicationStyle, setSelectedCommunicationStyle] = useState<string[]>([]);
  const [selectedWhatMakesThem, setSelectedWhatMakesThem] = useState<string[]>([]);
  const [selectedEthnicity, setSelectedEthnicity] = useState<string[]>([]);
  const [selectedRelationshipTypes, setSelectedRelationshipTypes] = useState<string[]>([]);
  const [selectedLanguagesSpoken, setSelectedLanguagesSpoken] = useState<string[]>([]);
  const [selectedBodyTypes, setSelectedBodyTypes] = useState<string[]>([]);
  const [selectedRelationshipStatus, setSelectedRelationshipStatus] = useState<string[]>([]);
  /** Per-filter "show if ran out" from the toggle in FilterValueSelectionPopup. Key = filter label (e.g. "What's Their Religion?"). */
  const [ranOutByFilter, setRanOutByFilter] = useState<Record<string, boolean>>({});

  const getRanOut = (filterLabel: string): boolean => ranOutByFilter[filterLabel] ?? false;

  const { t } = useTranslation(['profile', 'onboarding', 'common']);

  const collectFilterData = (): SearchFiltersPayload => {
    const payload: SearchFiltersPayload = {};

    // gender: { data: ["woman"] }
    if (genderChanged) {
      if (male) payload.gender = { data: ['man'] };
      else if (female) payload.gender = { data: ['woman'] };
      else if (nonBinary) payload.gender = { data: ['non-binary'] };
    }

    // age: { min, max }
    if (ageChanged) {
      payload.age = { min: ageMin, max: ageMax };
    }

    // location: { latitude, longitude, distance }
    if (distanceChanged) {
      payload.location = {
        ...(userLocation && { latitude: userLocation.latitude, longitude: userLocation.longitude }),
        distance,
      };
    }

    // All other filters: { data: string[], ran_out } from "Show if ran out" toggle
    if (selectedEducation) {
      payload.education_level = { data: [selectedEducation], ran_out: getRanOut("What's Their Highest Education Level?") };
    }
    if (selectedOccupation) {
      payload.occupation = { data: [selectedOccupation], ran_out: getRanOut("What's Their Occupation?") };
    }
    if (selectedReligion) {
      payload.religion = { data: [selectedReligion], ran_out: getRanOut("What's Their Religion?") };
    }
    if (selectedPoliticalViews) {
      payload.political_views = { data: [selectedPoliticalViews], ran_out: getRanOut('What Are Their Political Views?') };
    }
    if (selectedDrinking) {
      const drinkingMap: Record<string, string> = {
        'Non drinker': 'No',
        'Social drinker': 'Occasionally',
        'Heavy drinker': 'Yes',
      };
      payload.do_you_drink = {
        data: [drinkingMap[selectedDrinking] || selectedDrinking],
        ran_out: getRanOut('Do They Drink?'),
      };
    }
    if (selectedSmoking) {
      const smokingMap: Record<string, string> = {
        'Non smoker': 'No',
        'Light smoker': 'Yes',
        'Heavy smoker': 'Yes',
      };
      payload.do_you_smoke_cigarettes = {
        data: [smokingMap[selectedSmoking] || 'No'],
        ran_out: getRanOut('Do They Smoke Cigarettes?'),
      };
    }
    if (selectedWeed) {
      const weedMap: Record<string, string> = {
        'Non weed smoker': 'No',
        'Light weed smoker': 'Yes',
        'Heavy weed smoker': 'Yes',
      };
      payload.do_you_smoke_week = {
        data: [weedMap[selectedWeed] || 'No'],
        ran_out: getRanOut('Do They Smoke Weed?'),
      };
    }
    if (selectedExercise.length > 0) {
      payload.do_you_excercise = { data: selectedExercise, ran_out: getRanOut('Do They Exercise?') };
    }
    if (selectedPets.length > 0) {
      const petsMap: Record<string, string> = {
        'No pets': 'No',
      };
      const mappedPets = selectedPets.map(p => petsMap[p] || p);
      payload.do_you_have_any_pets = {
        data: mappedPets,
        ran_out: getRanOut('Do They Have Any Pets?'),
      };
    }
    if (selectedChildren.length > 0) {
      payload.has_children = { data: selectedChildren, ran_out: getRanOut('Do They Have Children?') };
    }
    if (selectedLoveLanguage.length > 0) {
      payload.love_language = {
        data: selectedLoveLanguage,
        ran_out: getRanOut("What's Their Love Language?"),
      };
    }
    if (selectedCommunicationStyle.length > 0) {
      payload.communication_style = { data: selectedCommunicationStyle, ran_out: getRanOut("What's Their Communication Style?") };
    }

    if (selectedEthnicity.length > 0) {
      payload.ethnicity = { data: selectedEthnicity, ran_out: getRanOut("What's Their Ethnicity?") };
    }

    if (selectedRelationshipTypes.length > 0) {
      payload.type_of_relationship = {
        data: selectedRelationshipTypes,
        ran_out: getRanOut('What Type Of Relationship Are They Looking For?'),
      };
    }

    if (selectedLanguagesSpoken.length > 0) {
      payload.languages_spoken = {
        data: selectedLanguagesSpoken,
        ran_out: getRanOut('What Language(s) Do They Speak?'),
      };
    }

    if (selectedBodyTypes.length > 0) {
      payload.body_type = { data: selectedBodyTypes, ran_out: getRanOut("What's Their Body Type?") };
    }

    if (selectedRelationshipStatus.length > 0) {
      payload.relationship_status = {
        data: selectedRelationshipStatus,
        ran_out: getRanOut("What's Their Relationship Status?"),
      };
    }

    const hobbiesRanOut = getRanOut('Their Hobbies And Interests?');
    if (selectedHobbies.length > 0) {
      const outdoorSports = selectedHobbies.filter(h =>
        ['Sports'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (outdoorSports.length > 0) {
        payload.outdoor_and_sports_hobbies = { data: outdoorSports, ran_out: hobbiesRanOut };
      }
      const artisticCreative = selectedHobbies.filter(h =>
        ['Music', 'Movies & TV shows'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (artisticCreative.length > 0) {
        payload.artistic_and_creative_hobbies = { data: artisticCreative, ran_out: hobbiesRanOut };
      }
      const intellectualEducational = selectedHobbies.filter(h =>
        ['Reading'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (intellectualEducational.length > 0) {
        payload.intellectual_and_educational_hobbies = {
          data: intellectualEducational,
          ran_out: hobbiesRanOut,
        };
      }
      const culinaryLifestyle = selectedHobbies.filter(h =>
        ['Cooking'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (culinaryLifestyle.length > 0) {
        payload.culinary_and_lifestyle_hobbies = { data: culinaryLifestyle, ran_out: hobbiesRanOut };
      }
      const fitnessWellness = selectedHobbies.filter(h =>
        ['Fitness'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (fitnessWellness.length > 0) {
        payload.fitness_and_wellness_hobbies = { data: fitnessWellness, ran_out: hobbiesRanOut };
      }
      const adventureExploration = selectedHobbies.filter(h =>
        ['Travel'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (adventureExploration.length > 0) {
        payload.adventure_and_exploration_hobbies = {
          data: adventureExploration,
          ran_out: hobbiesRanOut,
        };
      }
      const technologyGaming = selectedHobbies.filter(h =>
        ['Gaming'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (technologyGaming.length > 0) {
        payload.technology_and_gaming_hobbies = { data: technologyGaming, ran_out: hobbiesRanOut };
      }
    }

    if (selectedWhatMakesThem.length > 0) {
      payload.what_makes_them = {
        data: selectedWhatMakesThem,
        ran_out: getRanOut('What Makes Them, Them?'),
      };
    }

    return payload;
  };

  const handleApplyFilters = () => {
    const filters = collectFilterData();
    if (onApplyFilters) {
      onApplyFilters(filters);
    }
    onClose();
  };

  const handleClearFilters = () => {
    // Reset all filter states to default values
    setMale(false);
    setFemale(false);
    setNonBinary(false);
    setDistance(10);
    setAgeMin(18);
    setAgeMax(65);
    setSelectedEducation('');
    setSelectedOccupation('');
    setSelectedReligion('');
    setSelectedPoliticalViews('');
    setSelectedDrinking('');
    setSelectedSmoking('');
    setSelectedWeed('');
    setSelectedExercise([]);
    setSelectedPets([]);
    setSelectedHobbies([]);
    setSelectedLoveLanguage([]);
    setSelectedChildren([]);
    setSelectedCommunicationStyle([]);
    setSelectedWhatMakesThem([]);
    setSelectedEthnicity([]);
    setSelectedRelationshipTypes([]);
    setSelectedLanguagesSpoken([]);
    setSelectedBodyTypes([]);
    setSelectedRelationshipStatus([]);
    
    // Reset change tracking flags
    setGenderChanged(false);
    setDistanceChanged(false);
    setAgeChanged(false);
    setRanOutByFilter({});
    
    // Make API call with empty payload
    if (onApplyFilters) {
      onApplyFilters({});
    }
    onClose();
  };

  const handleFilterSelect = (selected: string | string[] | null, showIfRanOut?: boolean) => {
    if (!selectedFilterValue) return;
    
    const filterLabel = selectedFilterValue;
    if (showIfRanOut !== undefined) {
      setRanOutByFilter(prev => ({ ...prev, [filterLabel]: showIfRanOut }));
    }
    const isMultiSelect =
      filterLabel === 'Their Hobbies And Interests?' ||
      filterLabel === "What's Their Communication Style?" ||
      filterLabel === "What's Their Love Language?" ||
      filterLabel === 'Do They Have Children?' ||
      filterLabel === 'Do They Exercise?' ||
      filterLabel === 'Do They Have Any Pets?' ||
      filterLabel === 'What Makes Them, Them?' ||
      filterLabel === "What's Their Ethnicity?" ||
      filterLabel === 'What Type Of Relationship Are They Looking For?' ||
      filterLabel === 'What Language(s) Do They Speak?' ||
      filterLabel === "What's Their Body Type?" ||
      filterLabel === "What's Their Relationship Status?";
    
    // For single-select filters, only update if a value is selected
    // For multi-select filters, update even if null (to allow deselecting)
    if (!isMultiSelect && !selected) return;
    
    // Map filter selections to state variables based on filter label
    if (filterLabel === "What's Their Highest Education Level?") {
      setSelectedEducation(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === "What's Their Occupation?") {
      setSelectedOccupation(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === "What's Their Religion?") {
      setSelectedReligion(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === 'What Are Their Political Views?') {
      setSelectedPoliticalViews(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === 'Do They Drink?') {
      setSelectedDrinking(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === 'Do They Smoke Cigarettes?') {
      setSelectedSmoking(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === 'Do They Smoke Weed?') {
      setSelectedWeed(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === 'Do They Exercise?') {
      setSelectedExercise(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === 'Do They Have Any Pets?') {
      setSelectedPets(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === 'Their Hobbies And Interests?') {
      setSelectedHobbies(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === "What's Their Communication Style?") {
      setSelectedCommunicationStyle(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === 'Do They Have Children?') {
      setSelectedChildren(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === "What's Their Love Language?") {
      setSelectedLoveLanguage(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === 'What Makes Them, Them?') {
      setSelectedWhatMakesThem(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === "What's Their Ethnicity?") {
      setSelectedEthnicity(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === 'What Type Of Relationship Are They Looking For?') {
      setSelectedRelationshipTypes(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === 'What Language(s) Do They Speak?') {
      setSelectedLanguagesSpoken(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === "What's Their Body Type?") {
      setSelectedBodyTypes(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === "What's Their Relationship Status?") {
      setSelectedRelationshipStatus(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    }
    
    // For single-select filters, close the popup after selection
    // For multi-select filters, keep it open so user can select multiple options
    if (!isMultiSelect && selected) {
      setSelectedFilter(false);
    }
  };

  const optionsss =
    selectedFilterValue == 'Their Hobbies And Interests?'
      ? hobbiesOptions
      : selectedFilterValue == 'Do They Drink?'
      ? drinkingOptions
      : selectedFilterValue == 'Do They Smoke Cigarettes?'
      ? cigarettesSmokingOptions
      : selectedFilterValue == 'Do They Smoke Weed?'
      ? weedSmokingOptions
      : selectedFilterValue == 'Do They Exercise?'
      ? exerciseOptions
      : selectedFilterValue == 'Do They Have Any Pets?'
      ? petsOptions
      : selectedFilterValue == 'What Makes Them, Them?'
      ? whatMakesThemOptions
      : selectedFilterValue == "What's Their Communication Style?"
      ? communicationStyleOptions
      : selectedFilterValue == "What's Their Highest Education Level?"
      ? educationOptions
      : selectedFilterValue == "What's Their Love Language?"
      ? loveLanguageOptions
      : selectedFilterValue == "What's Their Zodiac Sign?"
      ? zodiacSignOptions
      : selectedFilterValue == 'Do They Have Children?'
      ? childrenOptions
      : selectedFilterValue == 'What Are Their Political Views?'
      ? politicalViewsOptions
      : selectedFilterValue == "What's Their Religion?"
      ? religionOptions
      : selectedFilterValue == "What's Their Occupation?"
      ? occupationOptions
      : selectedFilterValue == "What's Their Ethnicity?"
      ? ethnicityOptions
      : selectedFilterValue == 'What Type Of Relationship Are They Looking For?'
      ? relationshipTypeOptions
      : selectedFilterValue == 'What Language(s) Do They Speak?'
      ? languagesSpokenOptions
      : selectedFilterValue == "What's Their Body Type?"
      ? bodyTypeOptions
      : selectedFilterValue == "What's Their Relationship Status?"
      ? relationshipStatusOptions
      : null;
  return (
    <>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        statusBarTranslucent
        presentationStyle="overFullScreen">
        <BlurView
          style={styles.absoluteStyle}
          blurType="light"
          blurAmount={10}
          reducedTransparencyFallbackColor="white"
          pointerEvents="none"
        />
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={['#FFF', '#C3E8FF']}
            style={styles.dialogContainer}>
            <View style={styles.headingContainer}>
              <TouchableOpacity style={styles.icon_box_back} onPress={onClose}>
                <Image
                  style={styles.icon}
                  tintColor={colors.black}
                  source={images.icons.back2}
                />
              </TouchableOpacity>

              <Text size={16} style={styles.heading}>
                {basic ? t('profile:filters.basicFiltersHeading') : t('profile:filters.advancedFiltersHeading')}
              </Text>
            </View>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity
                style={[
                  styles.firstbutton,
                  {
                    backgroundColor: basic ? colors.orange : 'white',
                    borderColor: colors.orange,
                  },
                ]}
                onPress={() => {
                  setBasic(true);
                  setAdvance(false);
                }}>
                <Text
                  style={[
                    styles.firstText,
                    {color: basic ? 'white' : colors.orange},
                  ]}
                  weight="medium">
                  {t('profile:filters.basicTab')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.secondbutton,
                  {
                    backgroundColor: advance ? colors.orange : 'white',
                    borderColor: colors.orange,
                  },
                ]}
                onPress={() => {
                  setAdvance(true);
                  setBasic(false);
                }}>
                <Text
                  style={[
                    styles.secondText,
                    ,
                    {color: advance ? 'white' : colors.orange},
                  ]}
                  weight="medium">
                  {t('profile:filters.advancedTab')}
                </Text>
              </TouchableOpacity>
            </View>
            <Text
              weight="semibold"
              size={20}
              style={styles.headlineText}>
              {t('profile:filters.idealMatchHeading')}
            </Text>
            {advance && (
              <FlatList
                data={filtersOptionss}
                keyExtractor={(item, index) => index?.toString()}
                contentContainerStyle={{paddingBottom: BOTTOMBAR_HEIGHT}}
                renderItem={({item, index}) => (
                  <FiltersOption
                    value={item?.value}
                    onPress={() => {
                      setSelectedFilterValue(item?.label);
                      setSelectedFilter(true);
                    }}
                  />
                )}
                ListFooterComponent={() => (
                  <>
                    <Button
                      text={t('profile:filters.apply')}
                      style={{
                        width: '90%',
                        marginTop: heightPixel(20),
                        backgroundColor: colors.orange,
                      }}
                      onPress={handleApplyFilters}
                      rightIcon={false}
                    />

                    <Button
                      text={t('profile:filters.clear')}
                      style={{marginTop: heightPixel(5), width: '90%'}}
                      onPress={handleClearFilters}
                      rightIcon={false}
                      secondary
                    />
                  </>
                )}
              />
            )}
            {basic && (
              <>
                <View style={styles.secondContainer}>
                  <Text weight="medium" size={18} style={styles.genderlabel}>
                    {t('profile:filters.genderLabel')}
                  </Text>
                  <View style={styles.buttonsParentContainer}>
                    <TouchableOpacity
                      style={[
                        styles.buttonContainer,
                        {borderColor: male ? colors.darkPink : colors.gray},
                      ]}
                      onPress={() => {
                        setMale(true);
                        setFemale(false);
                        setNonBinary(false);
                        setGenderChanged(true);
                      }}>
                      <Image
                        source={images.icons.maleicon}
                        style={styles.maleicon}
                        tintColor={male ? colors.darkPink : colors.gray}
                      />
                      <Text
                        weight="regular"
                        size={12}
                        style={[
                          styles.heading,
                          {color: male ? colors.darkPink : colors.gray},
                        ]}>
                        {t('onboarding:gender.man')}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.buttonContainer,
                        {borderColor: female ? colors.darkPink : colors.gray},
                      ]}
                      onPress={() => {
                        setMale(false);
                        setFemale(true);
                        setNonBinary(false);
                        setGenderChanged(true);
                      }}>
                      <Image
                        source={images.icons.femaleicon}
                        style={styles.femaleicon}
                        tintColor={female ? colors.darkPink : colors.gray}
                      />
                      <Text
                        weight="regular"
                        size={12}
                        style={[
                          styles.heading,
                          {color: female ? colors.darkPink : colors.gray},
                        ]}>
                        {t('onboarding:gender.woman')}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.buttonContainer,
                      {
                        borderColor: nonBinary ? colors.darkPink : colors.gray,
                        alignSelf: 'center',
                        marginVertical: vh * 2,
                      },
                    ]}
                    onPress={() => {
                      setMale(false);
                      setFemale(false);
                      setNonBinary(true);
                      setGenderChanged(true);
                    }}>
                    <Image
                      source={images.icons.nonbinaryicon}
                      style={styles.nonbinaryicon}
                      tintColor={nonBinary ? colors.darkPink : colors.gray}
                    />
                    <Text
                      weight="regular"
                      size={12}
                      style={[
                        styles.heading,
                        {color: nonBinary ? colors.darkPink : colors.gray},
                      ]}>
                      {t('onboarding:gender.nonBinary')}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={{paddingHorizontal: 16, marginTop: 12}}>
                  <DistanceSliderr
                    value={distance}
                    onChange={(value) => {
                      setDistance(value);
                      setDistanceChanged(true);
                    }}
                    min={1}
                    max={200}
                    step={1}
                    unit={t('profile:filters.milesUnit')}
                    label={t('profile:filters.distance')}
                  />
                </View>

                {/* <PreciseRangeSlider
                                 /> */}

                <View style={{paddingHorizontal: 16, marginTop: 12}}>
                  <AgeBetweenSlider
                    min={18}
                    max={100}
                    initialLow={ageMin}
                    initialHigh={ageMax}
                    onChange={(low, high) => {
                      setAgeMin(low);
                      setAgeMax(high);
                      setAgeChanged(true);
                    }}
                  />
                </View>

                <Button
                  text={t('profile:filters.apply')}
                  style={{
                    width: '90%',
                    marginTop: heightPixel(20),
                    backgroundColor: colors.orange,
                  }}
                  onPress={handleApplyFilters}
                  rightIcon={false}
                />

                <Button
                  text={t('profile:filters.clear')}
                  style={{marginTop: heightPixel(5), width: '90%'}}
                  onPress={handleClearFilters}
                  rightIcon={false}
                  secondary
                />
              </>
            )}
          </LinearGradient>
          {/* Render value-selection popup as an overlay positioned over the whole filters modal */}
          <FilterValueSelectionPopup
            visible={selectedFilter}
            status="correct"
            heading={selectedFilterValue}
            subheading={t('profile:filters.selectPreferences')}
            onClose={() => setSelectedFilter(false)}
            options={optionsss || []}
            onSelect={handleFilterSelect}
            initialShowIfRanOut={selectedFilterValue ? (ranOutByFilter[selectedFilterValue] ?? false) : false}
            withinParentModal
            multiSelect={
              selectedFilterValue === 'Their Hobbies And Interests?' ||
              selectedFilterValue === "What's Their Communication Style?" ||
              selectedFilterValue === "What's Their Love Language?" ||
              selectedFilterValue === 'Do They Have Children?' ||
              selectedFilterValue === 'Do They Exercise?' ||
              selectedFilterValue === 'Do They Have Any Pets?' ||
              selectedFilterValue === 'What Makes Them, Them?' ||
              selectedFilterValue === "What's Their Ethnicity?" ||
              selectedFilterValue === 'What Type Of Relationship Are They Looking For?' ||
              selectedFilterValue === 'What Language(s) Do They Speak?' ||
              selectedFilterValue === "What's Their Body Type?" ||
              selectedFilterValue === "What's Their Relationship Status?"
            }
            initialValue={
              selectedFilterValue === "What's Their Highest Education Level?" ? selectedEducation :
              selectedFilterValue === "What's Their Occupation?" ? selectedOccupation :
              selectedFilterValue === "What's Their Religion?" ? selectedReligion :
              selectedFilterValue === 'What Are Their Political Views?' ? selectedPoliticalViews :
              selectedFilterValue === 'Do They Drink?' ? selectedDrinking :
              selectedFilterValue === 'Do They Smoke Cigarettes?' ? selectedSmoking :
              selectedFilterValue === 'Do They Smoke Weed?' ? selectedWeed :
              selectedFilterValue === 'Do They Exercise?' ? selectedExercise :
              selectedFilterValue === 'Do They Have Any Pets?' ? selectedPets :
              selectedFilterValue === 'Their Hobbies And Interests?' ? selectedHobbies :
              selectedFilterValue === "What's Their Love Language?" ? selectedLoveLanguage :
              selectedFilterValue === "What's Their Communication Style?" ? selectedCommunicationStyle :
              selectedFilterValue === 'Do They Have Children?' ? selectedChildren :
              selectedFilterValue === "What's Their Ethnicity?" ? selectedEthnicity :
              selectedFilterValue === 'What Type Of Relationship Are They Looking For?' ? selectedRelationshipTypes :
              selectedFilterValue === 'What Language(s) Do They Speak?' ? selectedLanguagesSpoken :
              selectedFilterValue === "What's Their Body Type?" ? selectedBodyTypes :
              selectedFilterValue === "What's Their Relationship Status?" ? selectedRelationshipStatus :
              selectedFilterValue === 'What Makes Them, Them?' ? selectedWhatMakesThem :
              null
            }
          />
        </View>
      </Modal>
    </>
  );
};
