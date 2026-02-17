import { View } from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import HeightSlider from '../../Components/HeightSlider';
import { HabitsSelection } from '../../Components/HabitsSelection';
import RadioButtonGroup from '../../Components/RadioButtonGroup';
import { navigate } from '../../Utils/navigation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const getOptionsSchema = () =>
  Yup.object().shape({
    communication_style: Yup.string().required(() => i18n.t('onboarding:options.validationCommunicationStyle')),
    love_language: Yup.string().required(() => i18n.t('onboarding:options.validationLoveLanguage')),
    education_level: Yup.string().required(() => i18n.t('onboarding:options.validationEducationLevel')),
    occupation: Yup.string().required(() => i18n.t('onboarding:options.validationOccupation')),
    zodiac_sign: Yup.string().required(() => i18n.t('onboarding:options.validationZodiacSign')),
    has_children: Yup.string().required(() => i18n.t('onboarding:options.validationHasChildren')),
    political_views: Yup.string().required(() => i18n.t('onboarding:options.validationPoliticalViews')),
    religion: Yup.string().required(() => i18n.t('onboarding:options.validationReligion')),
    ethnicity: Yup.string().required(() => i18n.t('onboarding:options.validationEthnicity')),
    languages_spoken: Yup.array()
      .of(Yup.string())
      .min(1, () => i18n.t('onboarding:options.validationLanguagesSpoken')),
    relationship_status: Yup.string().required(() => i18n.t('onboarding:options.validationRelationshipStatus')),
    body_type: Yup.string().required(() => i18n.t('onboarding:options.validationBodyType')),
    height: Yup.number().min(4, () => i18n.t('onboarding:options.validationHeightShort')).required(() => i18n.t('onboarding:options.validationHeightRequired')),
  });

const LANGUAGE_OPTIONS = [
  'English',
  'Chinese',
  'Czech',
  'Danish',
  'Dutch',
  'French',
  'German',
  'Greek',
  'Hebrew',
  'Italian',
  'Japanese',
  'Korean',
  'Norwegian',
  'Polish',
  'Portuguese',
  'Russian',
  'Sign language',
  'Spanish',
  'Swedish',
  'Other',
];

const OptionsScreen = () => {
  const { t } = useTranslation('onboarding');
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  const saveOptions = async (values: any) => {
    const response = await updateProfile(values);
    console.log('saveOptions response: ', response);

    if (response?.data?.status) {
      navigate('RelationshipScreen');
    }
  };

  return (
    <Formik
      initialValues={{
        communication_style: '',
        love_language: '',
        education_level: '',
        occupation: '',
        zodiac_sign: '',
        has_children: '',
        political_views: '',
        religion: '',
        ethnicity: '',
        languages_spoken: [],
        relationship_status: '',
        body_type: '',
        height: 4.1,
      }}
      validationSchema={getOptionsSchema()}
      onSubmit={saveOptions}>
      {({ handleSubmit, values, setFieldValue, errors, touched }) => (
        <AppWrapper contentContainerStyle={{ paddingTop: '2%' }} scroll>
          <Header heading={t('options.heading')} subheading="" headingSize={28} />

          <View style={{ marginTop: vh * 3 }}>
            <RadioButtonGroup
              question={t('options.communicationStyle')}
              options={['Texter', 'Bad texter', 'Better in person', 'Phone caller', 'Video chatter']}
              selectedOption={values.communication_style}
              onSelect={(val) => setFieldValue('communication_style', val)}
            />
            {errors.communication_style && touched.communication_style && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.communication_style}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.loveLanguage')}
              options={['Physical touch', 'Quality time', 'Acts of service', 'Gift giving', 'Receiving gifts', 'Words of affirmation']}
              selectedOption={values.love_language}
              onSelect={(val) => setFieldValue('love_language', val)}
            />
            {errors.love_language && touched.love_language && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.love_language}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.educationLevel')}
              options={['High school', 'Some college', 'Bachelors degree', 'Doctorate degree', 'Graduate degree', 'Associates degree']}
              selectedOption={values.education_level}
              onSelect={(val) => setFieldValue('education_level', val)}
            />
            {errors.education_level && touched.education_level && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.education_level}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2, width: widthPixel(343) }}>
            <Text size={20} family="JosefinSans" weight="semibold" style={{ marginBottom: heightPixel(1) }}>
              {t('options.occupation')}
            </Text>
            <InputField
              returnKeyType="next"
              name="occupation"
              value={values.occupation}
              placeholder={t('options.occupationPlaceholder')}
              placeholderTextColor={colors.darkBlue}
              onChangeText={(text) => setFieldValue('occupation', text)}
              multiline
              textInputContainerStyle={{
                height: heightPixel(202),
                width: widthPixel(343),
                borderRadius: vh * 3,
              }}
            />
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.zodiacSign')}
              options={['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']}
              selectedOption={values.zodiac_sign}
              onSelect={(val) => setFieldValue('zodiac_sign', val)}
            />
            {errors.zodiac_sign && touched.zodiac_sign && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.zodiac_sign}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.hasChildren')}
              options={['Yes', 'Yes and I want more', "Yes and I don't want more", 'No, but I want someday', 'No, but fine if partner has children', "No, and I don't want any", 'No']}
              selectedOption={values.has_children}
              onSelect={(val) => setFieldValue('has_children', val)}
              columnLayout
            />
            {errors.has_children && touched.has_children && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.has_children}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.politicalViews')}
              options={['Very conservative', 'Somewhat conservative', 'Moderate', 'Somewhat liberal', 'Very liberal', 'Prefer not to say', 'I hate politics']}
              selectedOption={values.political_views}
              onSelect={(val) => setFieldValue('political_views', val)}
              columnLayout
            />
            {errors.political_views && touched.political_views && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.political_views}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.religion')}
              options={['Agnostic', 'Atheist', 'Buddhist/Taoist', 'Christian', 'Christian/Catholic', 'Christian/LDS', 'Christian/Protestant', 'Christian/Other', 'Hindu', 'Jewish', 'Muslim/Islam', 'Methodist', 'Presbyterian', 'Pagan', 'No religion', 'Scientology', 'Spiritual, but not religious', 'Other']}
              selectedOption={values.religion}
              onSelect={(val) => setFieldValue('religion', val)}
            />
            {errors.religion && touched.religion && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.religion}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.ethnicity')}
              options={['Asian', 'Black/African Descent', 'Caribbean', 'Caucasian/White', 'East Indian', 'Hispanic/latino', 'Middle Eastern', 'Mixed race', 'Native American', 'Pacific Islander', 'South Asian', 'Other']}
              selectedOption={values.ethnicity}
              onSelect={(val) => setFieldValue('ethnicity', val)}
            />
            {errors.ethnicity && touched.ethnicity && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.ethnicity}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <HabitsSelection
              data={LANGUAGE_OPTIONS}
              title={t('options.languagesSpoken')}
              onChange={(val) => {
                const selectedLanguages = Object.keys(val).filter(lang => val[lang]);
                setFieldValue('languages_spoken', selectedLanguages)
              }}
              multi
            />
            {errors.languages_spoken && touched.languages_spoken && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.languages_spoken}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.relationshipStatus')}
              options={['Married', 'Divorced', 'Widowed', 'Separated', 'Single', 'In a relationship', 'Prefer not to say']}
              selectedOption={values.relationship_status}
              onSelect={(val) => setFieldValue('relationship_status', val)}
              columnLayout
            />
            {errors.relationship_status && touched.relationship_status && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.relationship_status}</Text>
            )}
          </View>

          <View style={{ marginTop: vh * 2 }}>
            <RadioButtonGroup
              question={t('options.bodyType')}
              options={['Slim', 'Athletic', 'Average', 'Curvy', 'Full figured', 'Petite', 'Heavy set']}
              selectedOption={values.body_type}
              onSelect={(val) => setFieldValue('body_type', val)}
              columnLayout
            />
            {errors.body_type && touched.body_type && (
              <Text style={{ color: 'red', marginTop: 5 }}>{errors.body_type}</Text>
            )}
          </View>

          {/* Height */}
          <HeightSlider height={values.height} setHeight={(val) => setFieldValue('height', val)} />
          {errors.height && touched.height && (
            <Text style={{ color: 'red', marginTop: 5, textAlign: 'center' }}>{errors.height}</Text>
          )}

          <Button text={t('common.next')} onPress={handleSubmit} isLoading={isLoading} />
        </AppWrapper>
      )}
    </Formik>
  );
};

export default OptionsScreen;
