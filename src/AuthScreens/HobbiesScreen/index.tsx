import {useState} from 'react';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {OptionSelection} from '../../Components/LanguageSelection';
import InputField from '../../Components/InputField';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';
import Button from '../../Components/Button';
import {navigate} from '../../Utils/navigation';

const HobbiesScreen = () => {
  const [sports, setSports] = useState<Record<string, boolean>>({});
  const [artHobbies, setArtHobbies] = useState<Record<string, boolean>>({});
  const [culinary, setCulinary] = useState<Record<string, boolean>>({});
  const [fitness, setFitness] = useState<Record<string, boolean>>({});
  const [adventure, setAdventure] = useState<Record<string, boolean>>({});
  const [techGaming, setTechGaming] = useState<Record<string, boolean>>({});
  const [community, setCommunity] = useState<Record<string, boolean>>({});

  const SPORT_OPTIONS = [
    'Soccer',
    'Basketball',
    'Baseball',
    'Tennis',
    'Cricket',
    'Rugby',
    'Golf',
    'Swimming',
    'Running',
    'Cycling',
    'Boxing',
    'MMA',
    'Table Tennis',
    'Volleyball',
    'Badminton',
    'Skiing',
    'Snowboarding',
    'Skateboarding',
    'Surfing',
    'Other',
  ];

  const ART_HOBBY_OPTIONS = [
    'Painting',
    'Drawing',
    'Photography',
    'Sculpting',
    'Pottery',
    'Calligraphy',
    'Graphic Design',
    'Animation',
    'Writing',
    'Poetry',
    'Creative Writing',
    'Acting',
    'Singing',
    'Music Production',
    'Film Making',
    'Knitting',
    'Dancing',
    'Music',
    'Sewing',
    'Crafting',
    'Origami',
    'Woodworking',
    'Gardening',
    'Other',
  ];

  const CULINARY_OPTIONS = [
    'Cooking',
    'Baking',
    'Mixology',
    'Wine Tasting',
    'Gardening (Herb, Vegetable, or Flower)',
    'Homebrewing',
    'Traveling',
    'DIY Projects',
    'Fermenting',
    'Interior Design',
    'Collecting (e.g., stamps, coins)',
    'Potluck Organizing',
    'Home Improvement',
    'Animal Care (Pet Sitting, Dog Walking)',
    'Other',
  ];

  const FITNESS_OPTIONS = [
    'Meditation',
    'Pilates',
    'Martial Arts (e.g., Karate, Taekwondo, Judo)',
    'Aerobics',
    'CrossFit',
    'Zumba',
    'Stretching',
    'Weightlifting',
    'Aromatherapy',
    'Mindfulness Practices',
    'Health & Wellness Coaching',
    'Nutrition Planning',
    'Other',
  ];
  const ADVENTURE_OPTIONS = [
    'Camping',
    'Backpacking',
    'Hiking',
    'Drone Flying',
    'Birdwatching',
    'Urban Exploration',
    'Traveling',
    'Road Tripping',
    'Geocaching',
    'Photography (Travel/Nature)',
    'Wildlife Observation',
    'Other',
  ];

  const TECH_GAMING_OPTIONS = [
    'Video Gaming',
    'Virtual Reality Gaming',
    'Esports',
    'Drones',
    'App Development',
    'Game Development',
    'Robotics',
    '3D Printing',
    'Augmented Reality',
    'VR/AR Exploration',
    'Electronic Music Production',
    'Other',
  ];

  const COMMUNITY_OPTIONS = [
    'Meetup Groups',
    'Charity Work',
    'Networking',
    'Organizing Events',
    'Blogging / Vlogging',
    'Public Speaking',
    'Panel Running',
    'Book Clubs',
    'Debate Teams',
    'Hosting Dinner Parties',
    'Social Media Content Creation / Influencing',
    'Mentoring',
    'Other',
  ];

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}}>
      <Header heading="Your Hobbies and Interests" headingSize={28} />

      <OptionSelection

        data={SPORT_OPTIONS}
        title="Outdoor and Sports Hobbies:"
        onChange={setSports}
        id={SPORT_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal:0,
        }}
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
      />

      <OptionSelection
        data={ART_HOBBY_OPTIONS}
        title="Creative and Artistic Hobbies:"
        onChange={setArtHobbies}
        id={ART_HOBBY_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal:0,
        }}
      />
      <InputField
        returnKeyType="next"
        name="artOther"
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

      <OptionSelection
        data={CULINARY_OPTIONS}
        title="Culinary and Lifestyle Hobbies:"
        onChange={setCulinary}
        id={CULINARY_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal:0,
        }}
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
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
      />

      <OptionSelection
        data={FITNESS_OPTIONS}
        title="Fitness and Wellness Hobbies:"
        onChange={setFitness}
        id={FITNESS_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal:0,
        }}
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
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
      />
      <OptionSelection
        data={ADVENTURE_OPTIONS}
        title="Adventure and Exploration Hobbies:"
        onChange={setAdventure}
        id={ADVENTURE_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal:0,
        }}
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
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
      />

      <OptionSelection
        data={TECH_GAMING_OPTIONS}
        title="Technology and Gaming Hobbies:"
        onChange={setTechGaming}
        id={TECH_GAMING_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal:0,
        }}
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
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
      />

      <OptionSelection
        data={COMMUNITY_OPTIONS}
        title="Social and Community Hobbies:"
        onChange={setCommunity}
        id={COMMUNITY_OPTIONS}
        containerStyle={{
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          paddingHorizontal:0,
        }}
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
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: widthPixel(10),
        }}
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
