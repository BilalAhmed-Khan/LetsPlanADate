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
  
  // Advanced filter states
  const [selectedEducation, setSelectedEducation] = useState<string>('');
  const [selectedOccupation, setSelectedOccupation] = useState<string>('');
  const [selectedReligion, setSelectedReligion] = useState<string>('');
  const [selectedPoliticalViews, setSelectedPoliticalViews] = useState<string>('');
  const [selectedDrinking, setSelectedDrinking] = useState<string>('');
  const [selectedSmoking, setSelectedSmoking] = useState<string>('');
  const [selectedExercise, setSelectedExercise] = useState<string>('');
  const [selectedPets, setSelectedPets] = useState<string>('');
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);

  const collectFilterData = (): FilterData => {
    const filters: FilterData = {};
    
    // Basic filters
    if (male) filters.gender = 'man';
    else if (female) filters.gender = 'woman';
    else if (nonBinary) filters.gender = 'non-binary';
    
    filters.distance = distance;
    filters.age_min = ageMin;
    filters.age_max = ageMax;
    
    // Advanced filters
    if (selectedEducation) filters.education_level = selectedEducation;
    if (selectedOccupation) filters.occupation = selectedOccupation;
    if (selectedReligion) filters.religion = selectedReligion;
    if (selectedPoliticalViews) filters.political_views = selectedPoliticalViews;
    if (selectedDrinking) filters.do_you_drink = selectedDrinking;
    if (selectedSmoking) filters.do_you_smoke_cigarettes = selectedSmoking;
    if (selectedExercise) filters.do_you_excercise = selectedExercise;
    if (selectedPets) filters.do_you_have_any_pets = selectedPets;
    if (selectedHobbies.length > 0) {
      // Categorize hobbies based on the filter structure
      filters.outdoor_and_sports_hobbies = selectedHobbies.filter(h => 
        ['hiking', 'football', 'soccer', 'basketball', 'tennis'].includes(h)
      );
      filters.artistic_and_creative_hobbies = selectedHobbies.filter(h => 
        ['painting', 'music', 'dancing', 'photography'].includes(h)
      );
      filters.intellectual_and_educational_hobbies = selectedHobbies.filter(h => 
        ['reading', 'chess', 'puzzles', 'learning'].includes(h)
      );
      filters.culinary_and_lifestyle_hobbies = selectedHobbies.filter(h => 
        ['cooking', 'baking', 'gardening'].includes(h)
      );
      filters.fitness_and_wellness_hobbies = selectedHobbies.filter(h => 
        ['yoga', 'gym', 'running', 'cycling'].includes(h)
      );
      filters.adventure_and_exploration_hobbies = selectedHobbies.filter(h => 
        ['traveling', 'camping', 'exploring'].includes(h)
      );
      filters.technology_and_gaming_hobbies = selectedHobbies.filter(h => 
        ['coding', 'gaming', 'tech'].includes(h)
      );
      filters.social_and_community_hobbies = selectedHobbies.filter(h => 
        ['volunteering', 'events', 'socializing'].includes(h)
      );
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
    setSelectedExercise('');
    setSelectedPets('');
    setSelectedHobbies([]);
    
    // Make API call with empty payload
    if (onApplyFilters) {
      onApplyFilters({});
    }
    onClose();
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
        statusBarTranslucent>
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
                    onChange={setDistance}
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
        </View>
      </Modal>

      <FilterValueSelectionPopup
        visible={selectedFilter}
        status="correct"
        heading={selectedFilterValue}
        subheading="James Harper has been unmatched successfully!"
        onClose={() => setSelectedFilter(false)}
        options={optionsss || []}
      />
    </>
  );
};
