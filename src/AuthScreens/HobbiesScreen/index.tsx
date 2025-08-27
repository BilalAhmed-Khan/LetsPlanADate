import { useState } from 'react';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { OptionSelection } from '../../Components/LanguageSelection';
import InputField from '../../Components/InputField';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';

const HobbiesScreen = () => {
  const [sports, setSports] = useState<Record<string, boolean>>({});
  const [artHobbies, setArtHobbies] = useState<Record<string, boolean>>({});
  const [intellect, setIntellect] = useState<Record<string, boolean>>({});
  const [culinary, setCulinary] = useState<Record<string, boolean>>({});
  const [fitness, setFitness] = useState<Record<string, boolean>>({});
  const [adventure, setAdventure] = useState<Record<string, boolean>>({});
  const [techGaming, setTechGaming] = useState<Record<string, boolean>>({});
  const [community, setCommunity] = useState<Record<string, boolean>>({});
  const [intellectOther, setIntellectOther] = useState<string>('');
  const SPORT_OPTIONS = [
    'Swimming',
    'Basketball',
    'Soccer',
    'Football',
    'Tennis',
    'Volleyball',
    'Baseball',
    'Cycling',
    'Running',
    'Hiking',
    'Skiing',
    'Snowboarding',
    'Rock climbing',
    'Surfing',
    'Skateboarding',
    'Martial arts',
    'Yoga',
    'Golf',
    'Archery',
    'Badminton',
    'Table tennis',
    'Cricket',
    'Horseback',
    'Riding',
    'Fishing',
    'Kayaking',
    'Sailing',
    'Canoeing',
    'CrossFit',
    'Fencing',
    'Softball',
    'Hunting',
    'Other',
  ];

  const ART_HOBBY_OPTIONS = [
    'Painting',
    'Drawing',
    'Photography',
    'Sculpting',
    'Pottery',
    'Calligraphy',
    'Graphic design',
    'Animation',
    'Writing',
    'Poetry',
    'Creative writing',
    'Acting',
    'Singing',
    'Gardening',
    'Music production',
    'Film making',
    'Knitting',
    'Dancing',
    'Woodworking',
    'Sewing',
    'Crafting',
    'Origami',
    'Playing musical instruments (Ex: Guitar, Piano, Violin)',
    'Other',
  ];
  const INTELLECT_OPTIONS = [
    'Reading',
    'Puzzles (Ex: Crosswords, Sudoku)',
    'Chess',
    'Learning new languages',
    'Blogging',
    'Coding/Programming',
    'Astronomy',
    'History research',
    'Geocaching',
    'Philosophy',
    'Debate',
    'Public speaking',
    'Public service',
    'Volunteering',
    'Watching documentaries',
    'Other',
  ];


  const LIFESTYLE_OPTIONS = [
    'Cooking',
    'Baking',
    'Mixology',
    'Wine tasting',
    'Gardening (Herb, Vegetable, or Flower)',
    'Homebrewing',
    'Fermenting',
    'Traveling',
    'Collecting (Ex., stamps, coins)',
    'DIY projects',
    'Home improvement',
    'Interior design',
    'Animal care (Pet Sitting, Dog Walking)',
    'Potluck organizing',
    'Other',
  ];

  const FITNESS_OPTIONS = [
    'Meditation',
    'Pilates',
    'Martial arts (e.g., Karate, Taekwondo, Judo)',
    'Aerobics',
    'Zumba',
    'CrossFit',
    'Weightlifting',
    'Stretching',
    'Mindfulness practices',
    'Aromatherapy',
    'Nutrition planning',
    'Health & wellness coaching',
    'Jogging/Running',
    'Other',
  ];
  const ADVENTURE_OPTIONS = [
    'Camping',
    'Traveling',
    'Backpacking',
    'Road tripping',
    'Hiking',
    'Geocaching',
    'Drone flying',
    'Photography (Travel and Nature)',
    'Birdwatching',
    'Urban exploration',
    'Wildlife observation',
    'Other',
  ];

  const TECH_GAMING_OPTIONS = [
    'Video gaming',
    'Virtual reality gaming',
    'Esports',
    'Drones',
    'App development',
    'Game development',
    'Robotics',
    '3D printing',
    'Augmented reality',
    'VR/AR exploration',
    'Electronic music production',
    'Other',
  ];

  const COMMUNITY_OPTIONS = [
    'Meetup groups',
    'Charity work',
    'Networking',
    'Organizing events',
    'Blogging / Vlogging',
    'Public speaking',
    'Event planning',
    'Book clubs',
    'Debate teams',
    'Hosting dinner parties',
    'Social media (Content creation, Influencing)',
    'Mentoring',
    'Other',
  ];

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <Header heading="Your Hobbies and Interests" headingSize={28} />

      <OptionSelection
        data={SPORT_OPTIONS}
        title="Outdoor and Sports Hobbies:"
        onChange={setSports}
        id={SPORT_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={SPORT_OPTIONS?.length}
      />
      <InputField
        returnKeyType="next"
        name="sportsOther"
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
        containerStyle={{ marginTop: 0 }}

      />

      <OptionSelection
        data={ART_HOBBY_OPTIONS}
        title="Creative and Artistic Hobbies:"
        onChange={setArtHobbies}
        id={ART_HOBBY_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={ART_HOBBY_OPTIONS?.length}
      />
      <InputField
        returnKeyType="next"
        name="intellectOther"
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
        containerStyle={{ marginTop: 0 }}
      />

      <OptionSelection
        data={INTELLECT_OPTIONS}
        title="Intellectual and Educational Hobbies:"
        onChange={setIntellect}
        id={INTELLECT_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={INTELLECT_OPTIONS?.length}
      />

      <InputField
        returnKeyType="next"
        name="intellectOther"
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
        containerStyle={{ marginTop: 0 }}
      />

      <OptionSelection
        data={LIFESTYLE_OPTIONS}
        title="Culinary and Lifestyle Hobbies:"
        onChange={setCulinary}
        id={LIFESTYLE_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={LIFESTYLE_OPTIONS?.length}
      />
      <InputField
        returnKeyType="next"
        name="culinaryOther"
        label="Others"
        placeholder="Write here"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(180),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
        containerStyle={{ marginTop: 0 }}
      />

      <OptionSelection
        data={FITNESS_OPTIONS}
        title="Fitness and Wellness Hobbies:"
        onChange={setFitness}
        id={FITNESS_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={FITNESS_OPTIONS?.length}
      />
      <InputField
        returnKeyType="next"
        name="fitnessOther"
        label="Others"
        placeholder="Write here"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(180),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
        containerStyle={{ marginTop: 0 }}
      />
      <OptionSelection
        data={ADVENTURE_OPTIONS}
        title="Adventure and Exploration Hobbies:"
        onChange={setAdventure}
        id={ADVENTURE_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={ADVENTURE_OPTIONS?.length}
      />
      <InputField
        returnKeyType="next"
        name="adventureOther"
        label="Others"
        placeholder="Write here"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(180),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
        containerStyle={{ marginTop: 0 }}
      />

      <OptionSelection
        data={TECH_GAMING_OPTIONS}
        title="Technology and Gaming Hobbies:"
        onChange={setTechGaming}
        id={TECH_GAMING_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={TECH_GAMING_OPTIONS?.length}
      />
      <InputField
        returnKeyType="next"
        name="techGamingOther"
        label="Others"
        placeholder="Write here"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(180),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
        containerStyle={{ marginTop: 0 }}
      />

      <OptionSelection
        data={COMMUNITY_OPTIONS}
        title="Social and Community Hobbies:"
        onChange={setCommunity}
        id={COMMUNITY_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal: 0,
        }}
        length={COMMUNITY_OPTIONS?.length}
      />
      <InputField
        returnKeyType="next"
        name="communityOther"
        label="Others"
        placeholder="Write here"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(180),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
        containerStyle={{ marginTop: 0 }}
      />
      <Button
        text="Next"
        onPress={() => {
          navigate('LifeStyleScreen');
        }}
      />
    </AppWrapper>
  );
};

export default HobbiesScreen;
