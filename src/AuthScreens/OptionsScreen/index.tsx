import { View } from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import { useState } from 'react';
import RadioButtonGroup from '../../Components/RadioButtonGroup';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import Text from '../../Components/Text';
import { OptionSelection } from '../../Components/LanguageSelection';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import HeightSlider from '../../Components/HeightSlider';
import { HabitsSelection } from '../../Components/HabitsSelection';

const OptionsScreen = () => {
  const [selected, setSelected] = useState('');
  const [love, setLove] = useState('');
  const [education, seteducation] = useState('');
  const [sign, setsign] = useState('');
  const [kids, setkids] = useState('');
  const [politics, setpolitics] = useState('');
  const [religion, setreligion] = useState('');
  const [ethnicity, setEthnicity] = useState('');
  const [languagesSpoken, setLanguagesSpoken] = useState<
    Record<string, boolean>
  >({});
  const [relationshipStatus, setRelationshipStatus] = useState('');
  const [bodyType, setBodyType] = useState('');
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

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }} scroll>
      {/* <View> */}
        <Header
          heading="What Makes You, You?"
          subheading=""
          headingSize={28}
        />
      {/* </View> */}

      <View style={{ marginTop: vh * 3 }}>
        <RadioButtonGroup
          question="What's your communication style?"
          options={[
            'Texter',
            'Bad texter',
            'Better in person',
            'Phone caller',
            'Video chatter',
          ]}
          selectedOption={selected}
          onSelect={setSelected}
        />
      </View>

      <View style={{ marginTop: vh * 2 }}>
        <RadioButtonGroup
          question="What's your love language?"
          options={[
            'Physical touch',
            'Quality time',
            'Acts of service',
            'Gift giving',
            'Receiving gifts',
            'Words of affirmation',
          ]}
          selectedOption={love}
          onSelect={setLove}
        />
      </View>
      <View style={{ marginTop: vh * 2 }}>
        <RadioButtonGroup
          question="What's your highest education level?"
          options={[
            'High school',
            'Some college',
            'Bachelors degree',
            'Doctorate degree',
            'Graduate degree',
            'Associates degree',
          ]}
          selectedOption={education}
          onSelect={seteducation}
        />
      </View>
      <View style={{ marginTop: vh * 2, width: widthPixel(343) }}>
        <Text
          size={20}
          family="JosefinSans"
          weight="semibold"
          style={{ marginBottom: heightPixel(1) }}>
          What's your occupation?
        </Text>

        <InputField
          returnKeyType="next"
          name="occupation"
          placeholder="Write here"
          placeholderTextColor={colors.darkBlue}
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
          question="What's your zodiac sign?"
          options={[
            'Aries',
            'Taurus',
            'Gemini',
            'Cancer',
            'Leo',
            'Virgo',
            'Libra',
            'Scorpio',
            'Sagittarius',
            'Capricorn',
            'Aquarius',
            'Pisces',
          ]}
          selectedOption={sign}
          onSelect={setsign}
        />
      </View>
      <View style={{ marginTop: vh * 2 }}>
        <RadioButtonGroup
          question="Do you have children?"
          options={[
            'Yes',
            'Yes and I want more',
            "Yes and I don't want more",
            'No, but I want someday',
            'No, but fine if partner has children',
            "No, and I don't want any",
            'No',
          ]}
          selectedOption={kids}
          onSelect={setkids}
          columnLayout={true}
        />
      </View>
      <View style={{ marginTop: vh * 2 }}>
        <RadioButtonGroup
          question="What are your political views?"
          options={[
            'Very conservative',
            'Somewhat conservative',
            'Moderate',
            'Somewhat liberal',
            'Very liberal',
            'Prefer not to say',
            'I hate politics',
          ]}
          selectedOption={politics}
          onSelect={setpolitics}
          columnLayout={true}
        />
      </View>
      <View style={{ marginTop: vh * 2 }}>
        <RadioButtonGroup
          question="What's your religion?"
          options={[
            'Agnostic',
            'Atheist',
            'Buddhist/Taoist',
            'Christian',
            'Christian/Catholic',
            'Christian/LDS',
            'Christian/Protestant',
            'Christian/Other',
            'Hindu',
            'Jewish',
            'Muslim/Islam',
            'Methodist',
            'Presbyterian',
            'Pagan',
            'No religion',
            'Scientology',
            'Spiritual, but not religious',
            'Other',
          ]}
          selectedOption={religion}
          onSelect={setreligion}
        />
        <View style={{ marginTop: vh * 2 }}>
          <RadioButtonGroup
            question="What's your ethnicity?"
            options={[
              'Asian',
              'Black/African Descent',
              'Caribbean',
              'Caucasian/White',
              'Christian/Catholic',
              'Christian/LDS',
              'East Indian',
              'Hispanic/latino',
              'Middle Eastern',
              'Mixed race',
              'Native American',
              'Pacific Islander',
              'South Asian',
              'Other',
            ]}
            selectedOption={ethnicity}
            onSelect={setEthnicity}
          />
        </View>
      </View>
      <View style={{ marginTop: vh * 2 }}>
        <HabitsSelection
          data={LANGUAGE_OPTIONS}
          title="What languages do you speak?"
          onChange={setLanguagesSpoken}
        />
      </View>
      <View style={{ marginTop: vh * 2 }}>
        <RadioButtonGroup
          question="What's your relationship status?"
          options={[
            'Married',
            'Divorced',
            'Widowed',
            'Separated',
            'Single',
            'In a relationship',
            'Prefer not to say',
          ]}
          selectedOption={relationshipStatus}
          onSelect={setRelationshipStatus}
          columnLayout
        />
      </View>

      <View style={{ marginTop: vh * 2 }}>
        <RadioButtonGroup
          question="What's your body type?"
          options={[
            'Slim',
            'Athletic',
            'Average',
            'Curvy',
            'Full figured',
            'Petite',
            'Heavy set',
          ]}
          selectedOption={bodyType}
          onSelect={setBodyType}
          columnLayout
        />
      </View>
      <HeightSlider />
      <Button
        text="Next"
        onPress={() => {
          navigate('RelationshipScreen');
        }}
      />

    </AppWrapper>
  );
};

export default OptionsScreen;
