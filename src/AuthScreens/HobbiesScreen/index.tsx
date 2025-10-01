import { useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { OptionSelection } from '../../Components/LanguageSelection';
import InputField from '../../Components/InputField';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';

// ✅ OPTIONS arrays
const SPORT_OPTIONS = ['Swimming', 'Basketball', 'Soccer', 'Football', 'Tennis', 'Volleyball', 'Baseball',
  'Cycling', 'Running', 'Hiking', 'Skiing', 'Snowboarding', 'Rock climbing', 'Surfing',
  'Skateboarding', 'Martial arts', 'Yoga', 'Golf', 'Archery', 'Badminton', 'Table tennis',
  'Cricket', 'Horseback', 'Riding', 'Fishing', 'Kayaking', 'Sailing', 'Canoeing', 'CrossFit',
  'Fencing', 'Softball', 'Hunting', 'Other',
];

const ART_HOBBY_OPTIONS = ['Painting', 'Drawing', 'Photography', 'Sculpting', 'Pottery', 'Calligraphy',
  'Graphic design', 'Animation', 'Writing', 'Poetry', 'Creative writing', 'Acting',
  'Singing', 'Gardening', 'Music production', 'Film making', 'Knitting', 'Dancing',
  'Woodworking', 'Sewing', 'Crafting', 'Origami', 'Playing musical instruments (Ex: Guitar, Piano, Violin)', 'Other',
];

const INTELLECT_OPTIONS = ['Reading', 'Puzzles (Ex: Crosswords, Sudoku)', 'Chess', 'Learning new languages',
  'Blogging', 'Coding/Programming', 'Astronomy', 'History research', 'Geocaching',
  'Philosophy', 'Debate', 'Public speaking', 'Public service', 'Volunteering', 'Watching documentaries', 'Other',
];

const LIFESTYLE_OPTIONS = ['Cooking', 'Baking', 'Mixology', 'Wine tasting', 'Gardening (Herb, Vegetable, or Flower)',
  'Homebrewing', 'Fermenting', 'Traveling', 'Collecting (Ex., stamps, coins)', 'DIY projects', 'Home improvement',
  'Interior design', 'Animal care (Pet Sitting, Dog Walking)', 'Potluck organizing', 'Other',
];

const FITNESS_OPTIONS = ['Meditation', 'Pilates', 'Martial arts (e.g., Karate, Taekwondo, Judo)', 'Aerobics',
  'Zumba', 'CrossFit', 'Weightlifting', 'Stretching', 'Mindfulness practices', 'Aromatherapy',
  'Nutrition planning', 'Health & wellness coaching', 'Jogging/Running', 'Other',
];

const ADVENTURE_OPTIONS = ['Camping', 'Traveling', 'Backpacking', 'Road tripping', 'Hiking', 'Geocaching',
  'Drone flying', 'Photography (Travel and Nature)', 'Birdwatching', 'Urban exploration', 'Wildlife observation', 'Other',
];

const TECH_GAMING_OPTIONS = ['Video gaming', 'Virtual reality gaming', 'Esports', 'Drones', 'App development',
  'Game development', 'Robotics', '3D printing', 'Augmented reality', 'VR/AR exploration',
  'Electronic music production', 'Other',
];

const COMMUNITY_OPTIONS = ['Meetup groups', 'Charity work', 'Networking', 'Organizing events', 'Blogging / Vlogging',
  'Public speaking', 'Event planning', 'Book clubs', 'Debate teams', 'Hosting dinner parties',
  'Social media (Content creation, Influencing)', 'Mentoring', 'Other',
];

const HobbiesScreen = () => {
  const [sports, setSports] = useState<Record<string, boolean>>({});
  const [artHobbies, setArtHobbies] = useState<Record<string, boolean>>({});
  const [intellect, setIntellect] = useState<Record<string, boolean>>({});
  const [culinary, setCulinary] = useState<Record<string, boolean>>({});
  const [fitness, setFitness] = useState<Record<string, boolean>>({});
  const [adventure, setAdventure] = useState<Record<string, boolean>>({});
  const [techGaming, setTechGaming] = useState<Record<string, boolean>>({});
  const [community, setCommunity] = useState<Record<string, boolean>>({});

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  // ✅ Validation Schema (require "Other" if selected)
  const getValidationSchema = () =>
    Yup.object().shape({
      sportsOther: Yup.string().when([], {
        is: () => sports['Other'] === true,
        then: (schema) => schema.required('Please specify your other sport'),
      }),
      artOther: Yup.string().when([], {
        is: () => artHobbies['Other'] === true,
        then: (schema) => schema.required('Please specify your other art hobby'),
      }),
      intellectOther: Yup.string().when([], {
        is: () => intellect['Other'] === true,
        then: (schema) => schema.required('Please specify your other intellect hobby'),
      }),
      culinaryOther: Yup.string().when([], {
        is: () => culinary['Other'] === true,
        then: (schema) => schema.required('Please specify your other culinary hobby'),
      }),
      fitnessOther: Yup.string().when([], {
        is: () => fitness['Other'] === true,
        then: (schema) => schema.required('Please specify your other fitness hobby'),
      }),
      adventureOther: Yup.string().when([], {
        is: () => adventure['Other'] === true,
        then: (schema) => schema.required('Please specify your other adventure hobby'),
      }),
      techGamingOther: Yup.string().when([], {
        is: () => techGaming['Other'] === true,
        then: (schema) => schema.required('Please specify your other tech hobby'),
      }),
      communityOther: Yup.string().when([], {
        is: () => community['Other'] === true,
        then: (schema) => schema.required('Please specify your other community hobby'),
      }),
    });

  return (
    <Formik
      initialValues={{
        sportsOther: '',
        artOther: '',
        intellectOther: '',
        culinaryOther: '',
        fitnessOther: '',
        adventureOther: '',
        techGamingOther: '',
        communityOther: '',
      }}
      validationSchema={getValidationSchema()}
      onSubmit={async (values) => {
        const formatSelected = (obj: Record<string, boolean>, otherVal: string) => {
          const selected = Object.keys(obj).filter((k) => obj[k]);
          if (obj['Other'] && otherVal) {
            // replace "Other" with custom value
            return selected.map((s) => (s === 'Other' ? otherVal : s));
          }
          return selected;
        };

        const payload = {
          outdoor_and_sports_hobbies: formatSelected(sports, values.sportsOther),
          artistic_and_creative_hobbies: formatSelected(artHobbies, values.artOther),
          intellectual_and_educational_hobbies: formatSelected(intellect, values.intellectOther),
          culinary_and_lifestyle_hobbies: formatSelected(culinary, values.culinaryOther),
          fitness_and_wellness_hobbies: formatSelected(fitness, values.fitnessOther),
          adventure_and_exploration_hobbies: formatSelected(adventure, values.adventureOther),
          technology_and_gaming_hobbies: formatSelected(techGaming, values.techGamingOther),
          social_and_community_hobbies: formatSelected(community, values.communityOther),
        };

        console.log('Final Payload:', payload);

        const response = await updateProfile(payload);
        if (response?.data?.status) {
          navigate('LifeStyleScreen');
        }
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
        <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
          <Header heading="Your Hobbies and Interests" headingSize={28} />

          {/* Sports */}
          <OptionSelection
            data={SPORT_OPTIONS}
            title="Outdoor and Sports Hobbies:"
            onChange={setSports}
            id={'SPORT_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={SPORT_OPTIONS?.length}
          />
          {sports['Other'] && (
            <InputField
              name="sportsOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('sportsOther')}
              onBlur={handleBlur('sportsOther')}
              value={values.sportsOther}
              error={errors.sportsOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          {/* Arts */}
          <OptionSelection
            data={ART_HOBBY_OPTIONS}
            title="Creative and Artistic Hobbies:"
            onChange={setArtHobbies}
            id={'ART_HOBBY_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={ART_HOBBY_OPTIONS?.length}
          />
          {artHobbies['Other'] && (
            <InputField
              name="artOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('artOther')}
              onBlur={handleBlur('artOther')}
              value={values.artOther}
              error={errors.artOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          {/* Intellect */}
          <OptionSelection
            data={INTELLECT_OPTIONS}
            title="Intellectual and Educational Hobbies:"
            onChange={setIntellect}
            id={'INTELLECT_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={INTELLECT_OPTIONS?.length}
          />
          {intellect['Other'] && (
            <InputField
              name="intellectOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('intellectOther')}
              onBlur={handleBlur('intellectOther')}
              value={values.intellectOther}
              error={errors.intellectOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          {/* Culinary */}
          <OptionSelection
            data={LIFESTYLE_OPTIONS}
            title="Culinary and Lifestyle Hobbies:"
            onChange={setCulinary}
            id={'LIFESTYLE_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={LIFESTYLE_OPTIONS?.length}
          />
          {culinary['Other'] && (
            <InputField
              name="culinaryOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('culinaryOther')}
              onBlur={handleBlur('culinaryOther')}
              value={values.culinaryOther}
              error={errors.culinaryOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          {/* Fitness */}
          <OptionSelection
            data={FITNESS_OPTIONS}
            title="Fitness and Wellness Hobbies:"
            onChange={setFitness}
            id={'FITNESS_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={FITNESS_OPTIONS?.length}
          />
          {fitness['Other'] && (
            <InputField
              name="fitnessOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('fitnessOther')}
              onBlur={handleBlur('fitnessOther')}
              value={values.fitnessOther}
              error={errors.fitnessOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          {/* Adventure */}
          <OptionSelection
            data={ADVENTURE_OPTIONS}
            title="Adventure and Exploration Hobbies:"
            onChange={setAdventure}
            id={'ADVENTURE_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={ADVENTURE_OPTIONS?.length}
          />
          {adventure['Other'] && (
            <InputField
              name="adventureOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('adventureOther')}
              onBlur={handleBlur('adventureOther')}
              value={values.adventureOther}
              error={errors.adventureOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          {/* Tech */}
          <OptionSelection
            data={TECH_GAMING_OPTIONS}
            title="Technology and Gaming Hobbies:"
            onChange={setTechGaming}
            id={'TECH_GAMING_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={TECH_GAMING_OPTIONS?.length}
          />
          {techGaming['Other'] && (
            <InputField
              name="techGamingOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('techGamingOther')}
              onBlur={handleBlur('techGamingOther')}
              value={values.techGamingOther}
              error={errors.techGamingOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          {/* Community */}
          <OptionSelection
            data={COMMUNITY_OPTIONS}
            title="Social and Community Hobbies:"
            onChange={setCommunity}
            id={'COMMUNITY_OPTIONS'}
            containerStyle={{
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
            length={COMMUNITY_OPTIONS?.length}
          />
          {community['Other'] && (
            <InputField
              name="communityOther"
              label="Others"
              placeholder="Write here"
              placeholderTextColor={colors.darkBlue}
              multiline
              onChangeText={handleChange('communityOther')}
              onBlur={handleBlur('communityOther')}
              value={values.communityOther}
              error={errors.communityOther}
              textInputContainerStyle={{ height: heightPixel(120), width: widthPixel(343), borderRadius: widthPixel(10) }}
            />
          )}

          <Button text="Next" onPress={handleSubmit as any} isLoading={isLoading} />
        </AppWrapper>
      )}
    </Formik>
  );
};

export default HobbiesScreen;
