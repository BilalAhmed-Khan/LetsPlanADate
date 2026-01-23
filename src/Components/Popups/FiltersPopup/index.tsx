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
  weedSmokingOptions,
  whatMakesThemOptions,
  zodiacSignOptions,
} from '../../../Utils/data';
import FiltersOption from '../../FiltersOption';
import {FilterValueSelectionPopup} from '../FilterValueSelectionPopup';
import DistanceSliderr from '../../DistanceSliderr';

import PreciseRangeSlider from '../../../Components/AgeSlider';
import AgeBetweenSlider from '../../AgeBetweenSlider';

export interface FilterData {
  age_min?: number;
  age_max?: number;
  gender?: string;
  latitude?: number;
  longitude?: number;
  distance?: number;
  education_level?: string;
  occupation?: string;
  religion?: string;
  ethnicity?: string;
  political_views?: string;
  relationship_status?: string;
  body_type?: string;
  do_you_drink?: string;
  do_you_smoke_cigarettes?: string;
  do_you_smoke_week?: string;
  do_you_excercise?: string;
  do_you_have_any_pets?: string;
  languages_spoken?: string[];
  outdoor_and_sports_hobbies?: string[];
  artistic_and_creative_hobbies?: string[];
  intellectual_and_educational_hobbies?: string[];
  culinary_and_lifestyle_hobbies?: string[];
  fitness_and_wellness_hobbies?: string[];
  adventure_and_exploration_hobbies?: string[];
  technology_and_gaming_hobbies?: string[];
  social_and_community_hobbies?: string[];
}

interface FiltersPopupProps extends IFiltersPopup {
  onApplyFilters?: (filters: FilterData) => void;
}

export const FiltersPopup: FC<FiltersPopupProps> = ({
  visible,
  button = [{text: 'Ok', isLoading: false}],
  onClose,
  heading,
  subheading,
  status = 'correct',
  onApplyFilters,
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
  const [selectedExercise, setSelectedExercise] = useState<string>('');
  const [selectedPets, setSelectedPets] = useState<string>('');
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const [selectedChildren, setSelectedChildren] = useState<string>('');
  const [selectedCommunicationStyle, setSelectedCommunicationStyle] = useState<string[]>([]);

  const collectFilterData = (): FilterData => {
    const filters: FilterData = {};
    
    // Basic filters - only include if they've been explicitly changed
    if (genderChanged) {
      if (male) filters.gender = 'man';
      else if (female) filters.gender = 'woman';
      else if (nonBinary) filters.gender = 'non-binary';
    }
    
    if (distanceChanged) {
      filters.distance = distance;
    }
    
    if (ageChanged) {
      filters.age_min = ageMin;
      filters.age_max = ageMax;
    }
    
    // Advanced filters - map to API payload structure
    if (selectedEducation) filters.education_level = selectedEducation;
    if (selectedOccupation) filters.occupation = selectedOccupation;
    if (selectedReligion) filters.religion = selectedReligion.toLowerCase();
    if (selectedPoliticalViews) filters.political_views = selectedPoliticalViews.toLowerCase();
    if (selectedDrinking) {
      // Map drinking options to API format - API expects values like "socially"
      const drinkingMap: Record<string, string> = {
        'Non drinker': 'no',
        'Social drinker': 'socially',
        'Heavy drinker': 'yes',
      };
      filters.do_you_drink = drinkingMap[selectedDrinking] || selectedDrinking.toLowerCase();
    }
    if (selectedSmoking) {
      // Map smoking options to API format - API expects "no" or "yes"
      const smokingMap: Record<string, string> = {
        'Non smoker': 'no',
        'Light smoker': 'yes',
        'Heavy smoker': 'yes',
      };
      filters.do_you_smoke_cigarettes = smokingMap[selectedSmoking] || 'no';
    }
    if (selectedWeed) {
      // Map weed options to API format - API expects "no" or "yes" (note: API field is "do_you_smoke_week")
      const weedMap: Record<string, string> = {
        'Non weed smoker': 'no',
        'Light weed smoker': 'yes',
        'Heavy weed smoker': 'yes',
      };
      filters.do_you_smoke_week = weedMap[selectedWeed] || 'no';
    }
    if (selectedExercise) {
      // API expects values like "regularly", "daily", etc.
      filters.do_you_excercise = selectedExercise.toLowerCase();
    }
    if (selectedPets) {
      // API expects values like "dog", "cat", etc. or "no pets"
      const petsMap: Record<string, string> = {
        'No pets': 'no',
      };
      filters.do_you_have_any_pets = petsMap[selectedPets] || selectedPets.toLowerCase();
    }
    
    // Categorize hobbies based on the actual hobby options
    if (selectedHobbies.length > 0) {
      // Map hobbies to categories based on the actual options from data.ts
      // outdoor_and_sports_hobbies: Sports
      const outdoorSports = selectedHobbies.filter(h => 
        ['Sports'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (outdoorSports.length > 0) {
        filters.outdoor_and_sports_hobbies = outdoorSports;
      }
      
      // artistic_and_creative_hobbies: Music, Movies & TV shows
      const artisticCreative = selectedHobbies.filter(h => 
        ['Music', 'Movies & TV shows'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (artisticCreative.length > 0) {
        filters.artistic_and_creative_hobbies = artisticCreative;
      }
      
      // intellectual_and_educational_hobbies: Reading
      const intellectualEducational = selectedHobbies.filter(h => 
        ['Reading'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (intellectualEducational.length > 0) {
        filters.intellectual_and_educational_hobbies = intellectualEducational;
      }
      
      // culinary_and_lifestyle_hobbies: Cooking
      const culinaryLifestyle = selectedHobbies.filter(h => 
        ['Cooking'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (culinaryLifestyle.length > 0) {
        filters.culinary_and_lifestyle_hobbies = culinaryLifestyle;
      }
      
      // fitness_and_wellness_hobbies: Fitness
      const fitnessWellness = selectedHobbies.filter(h => 
        ['Fitness'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (fitnessWellness.length > 0) {
        filters.fitness_and_wellness_hobbies = fitnessWellness;
      }
      
      // adventure_and_exploration_hobbies: Travel
      const adventureExploration = selectedHobbies.filter(h => 
        ['Travel'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (adventureExploration.length > 0) {
        filters.adventure_and_exploration_hobbies = adventureExploration;
      }
      
      // technology_and_gaming_hobbies: Gaming
      const technologyGaming = selectedHobbies.filter(h => 
        ['Gaming'].some(cat => h.toLowerCase() === cat.toLowerCase())
      );
      if (technologyGaming.length > 0) {
        filters.technology_and_gaming_hobbies = technologyGaming;
      }
    }
    
    return filters;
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
    setSelectedExercise('');
    setSelectedPets('');
    setSelectedHobbies([]);
    setSelectedChildren('');
    setSelectedCommunicationStyle([]);
    
    // Reset change tracking flags
    setGenderChanged(false);
    setDistanceChanged(false);
    setAgeChanged(false);
    
    // Make API call with empty payload
    if (onApplyFilters) {
      onApplyFilters({});
    }
    onClose();
  };

  const handleFilterSelect = (selected: string | string[] | null) => {
    if (!selectedFilterValue) return;
    
    const filterLabel = selectedFilterValue;
    const isMultiSelect = filterLabel === 'Their Hobbies And Interests?' || 
                         filterLabel === "What's Their Communication Style?";
    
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
      setSelectedExercise(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === 'Do They Have Any Pets?') {
      setSelectedPets(Array.isArray(selected) ? selected[0] : (selected || ''));
    } else if (filterLabel === 'Their Hobbies And Interests?') {
      setSelectedHobbies(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === "What's Their Communication Style?") {
      setSelectedCommunicationStyle(Array.isArray(selected) ? selected : (selected ? [selected] : []));
    } else if (filterLabel === 'Do They Have Children?') {
      setSelectedChildren(Array.isArray(selected) ? selected[0] : (selected || ''));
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
                {basic ? 'Basic Filters' : 'Advanced Filters'}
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
                  Basic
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
                  Advance
                </Text>
              </TouchableOpacity>
            </View>
            <Text
              weight="semibold"
              size={20}
              style={styles.headlineText}>
              What's your ideal match?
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
                      text="Apply"
                      style={{
                        width: '90%',
                        marginTop: heightPixel(20),
                        backgroundColor: colors.orange,
                      }}
                      onPress={handleApplyFilters}
                      rightIcon={false}
                    />

                    <Button
                      text="Clear"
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
                    Gender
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
                        Male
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
                        Female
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
                      Non Binary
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
                    unit="miles"
                  />
                </View>

                {/* <PreciseRangeSlider
                                 /> */}

                <View style={{paddingHorizontal: 16, marginTop: 12}}>
                  <AgeBetweenSlider 
                    min={18}
                    max={100}
                    onChange={(low, high) => {
                      setAgeMin(low);
                      setAgeMax(high);
                      setAgeChanged(true);
                    }}
                  />
                </View>

                <Button
                  text="Apply"
                  style={{
                    width: '90%',
                    marginTop: heightPixel(20),
                    backgroundColor: colors.orange,
                  }}
                  onPress={handleApplyFilters}
                  rightIcon={false}
                />

                <Button
                  text="Clear"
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
            subheading="Select your preferences"
            onClose={() => setSelectedFilter(false)}
            options={optionsss || []}
            onSelect={handleFilterSelect}
            withinParentModal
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
              selectedFilterValue === "What's Their Communication Style?" ? selectedCommunicationStyle :
              selectedFilterValue === 'Do They Have Children?' ? selectedChildren :
              null
            }
          />
        </View>
      </Modal>
    </>
  );
};
