import { useState } from 'react';
import { View } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Header from '../../Components/Header';
import { HabitsSelection } from '../../Components/HabitsSelection';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';

// ✅ Options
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
  "Don't have, but love them",
  'Allergic to pets',
  'Others',
];

// ✅ Validation Schema
const LifeStyleSchema = Yup.object().shape({
  others: Yup.string().when('pets', {
    is: (pets: string[]) => pets?.includes('Others'),
    then: schema => schema.required('Please specify your pet in Others'),
    otherwise: schema => schema.notRequired(),
  }),
});

const LifeStyleScreen = () => {
  // single select states
  const [selectedDrink, setSelectedDrink] = useState<string | null>(null);
  const [selectedCigarettes, setSelectedCigarettes] = useState<string | null>(null);
  const [selectedWeed, setSelectedWeed] = useState<string | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);

  // multi select state
  const [selectedPets, setSelectedPets] = useState<Record<string, boolean>>({});

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  // ✅ Format pets (multi-select) - returns comma-separated string
  const formatPets = (obj: Record<string, boolean>, otherVal?: string) => {
    const selected = Object.keys(obj).filter(k => obj[k]);
    if (obj['Others'] && otherVal) selected.push(otherVal);
    return selected.join(', '); // Convert array to string
  };

  return (
    <Formik
      initialValues={{ others: '' }}
      validationSchema={LifeStyleSchema}
      onSubmit={async (values) => {
        const payload = {
          do_you_drink: selectedDrink || '',
          do_you_smoke_cigarettes: selectedCigarettes || '',
          do_you_smoke_week: selectedWeed || '',
          do_you_excercise: selectedExercise || '',
          do_you_have_any_pets: formatPets(selectedPets, values.others),
          others: values.others,
        };

        console.log('Lifestyle Payload:', payload);

        const response = await updateProfile(payload);
        console.log('lifestyle response: ', response);

        if (response?.data?.status) {
          navigate('RecentPictures');
        }
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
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
              multi
            />
          </View>

          {/* ✅ Always visible */}
          <InputField
            name="others"
            label="Others"
            placeholder="Write here"
            placeholderTextColor={colors.darkBlue}
            multiline
            onChangeText={handleChange('others')}
            onBlur={handleBlur('others')}
            value={values.others}
            error={errors.others}
            textInputContainerStyle={{
              height: heightPixel(202),
              width: widthPixel(343),
              borderRadius: widthPixel(10),
            }}
          />

          <Button text="Next" isLoading={isLoading} onPress={handleSubmit as any} />
        </AppWrapper>
      )}
    </Formik>
  );
};

export default LifeStyleScreen;
