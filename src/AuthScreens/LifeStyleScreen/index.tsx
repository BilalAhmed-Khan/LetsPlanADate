import { useState } from 'react';
import { View } from 'react-native';
import Header from '../../Components/Header';
import { OptionSelection } from '../../Components/LanguageSelection';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { HabitsSelection } from '../../Components/HabitsSelection';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';

const LifeStyleScreen = () => {
  const [selectedDrink, setSelectedDrink] = useState<Record<string, boolean>>(
    {},
  );
  const [selectedCigarettes, setSelectedCigarettes] = useState<
    Record<string, boolean>
  >({});
  const [selectedWeed, setSelectedWeed] = useState<Record<string, boolean>>({});
  const [selectedExercise, setSelectedExercise] = useState<
    Record<string, boolean>
  >({});
  const [selectedPets, setSelectedPets] = useState<Record<string, boolean>>({});

  const drinkOptions = ['Non drinker', 'Social drinker', 'Heavy drinker'];
  const cigaretteOptions = ['Non smoker', 'Social smoker', 'Heavy smoker'];
  const weedOptions = ['Non smoker', 'Social smoker', 'Heavy smoker'];
  const exerciseOptions = ['Everyday', 'Often', 'Sometimes', 'Never'];
  const petOptions = [
    'Dog',
    'Cat',
    'Fish',
    'Turtle',
    'Want a pet',
    'No',
    'Don\'t have, but love them',
    'Allergic to pets',
    'Others',
  ];

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <Header heading="Let's Talk About Lifestyle Habits" headingSize={28} />

      <View style={{ marginBottom: vh }}>
        <HabitsSelection
          data={drinkOptions}
          title="Do you drink?"
          onChange={setSelectedDrink}
        />
      </View>

      <View style={{ marginBottom: vh }}>
        <HabitsSelection
          data={cigaretteOptions}
          title="Do you smoke cigarettes?"
          onChange={setSelectedCigarettes}
        />
      </View>

      <View style={{ marginBottom: vh }}>
        <HabitsSelection
          data={weedOptions}
          title="Do you smoke weed?"
          onChange={setSelectedWeed}
        />
      </View>

      <View style={{ marginBottom: vh }}>
        <HabitsSelection
          data={exerciseOptions}
          title="Do you exercise?"
          onChange={setSelectedExercise}
        />
      </View>

      <View style={{ marginBottom: vh }}>
        <HabitsSelection
          data={petOptions}
          title="Do you have any pets?"
          onChange={setSelectedPets}
        />
      </View>

      <InputField
        returnKeyType="next"
        name="others"
        label="Others"
        placeholder="Write here"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
      />
      <Button
        text="Next"
        onPress={() => {
          navigate('RecentPictures');
        }}
      />
    </AppWrapper>
  );
};

export default LifeStyleScreen;
