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
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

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
const getLifeStyleSchema = () =>
  Yup.object().shape({
    others: Yup.string().when('pets', {
      is: (pets: string[]) => pets?.includes('Others'),
      then: schema => schema.required(() => i18n.t('onboarding:lifestyle.validationOthersPet')),
      otherwise: schema => schema.notRequired(),
    }),
  });

const LifeStyleScreen = () => {
  const { t } = useTranslation('onboarding');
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
      validationSchema={getLifeStyleSchema()}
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
          <Header heading={t('lifestyle.heading')} headingSize={28} />

          <View style={{ marginBottom: vh }}>
            <HabitsSelection
              data={drinkOptions}
              title={t('lifestyle.doYouDrink')}
              onChange={setSelectedDrink}
            />
          </View>

          <View style={{ marginBottom: vh }}>
            <HabitsSelection
              data={cigaretteOptions}
              title={t('lifestyle.doYouSmokeCigarettes')}
              onChange={setSelectedCigarettes}
            />
          </View>

          <View style={{ marginBottom: vh }}>
            <HabitsSelection
              data={weedOptions}
              title={t('lifestyle.doYouSmokeWeed')}
              onChange={setSelectedWeed}
            />
          </View>

          <View style={{ marginBottom: vh }}>
            <HabitsSelection
              data={exerciseOptions}
              title={t('lifestyle.doYouExercise')}
              onChange={setSelectedExercise}
            />
          </View>

          <View style={{ marginBottom: vh }}>
            <HabitsSelection
              data={petOptions}
              title={t('lifestyle.doYouHavePets')}
              onChange={setSelectedPets}
              multi
            />
          </View>

          <InputField
            name="others"
            label={t('lifestyle.others')}
            placeholder={t('lifestyle.othersPlaceholder')}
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

          <Button text={t('common.next')} isLoading={isLoading} onPress={handleSubmit as any} />
        </AppWrapper>
      )}
    </Formik>
  );
};

export default LifeStyleScreen;
