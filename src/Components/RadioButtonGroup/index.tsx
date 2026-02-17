import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { font, heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../Text';
import { useTranslation } from 'react-i18next';

interface RadioButtonGroupProps {
  question?: string;
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
  columnLayout?: boolean; // NEW PROP
}

const RadioButtonGroup: React.FC<RadioButtonGroupProps> = ({
  question,
  options = [],
  selectedOption,
  onSelect,
  columnLayout = false, // DEFAULT: false (i.e., row layout)
}) => {
  const { t } = useTranslation('onboarding');

  const layoutStyle = columnLayout ? styles.optionColumn : styles.optionRow;

  const getTranslatedOption = (option: string): string => {
    switch (option) {
      // Communication style
      case 'Texter':
        return t('options.communicationStyleOptions.texter');
      case 'Bad texter':
        return t('options.communicationStyleOptions.badTexter');
      case 'Better in person':
        return t('options.communicationStyleOptions.betterInPerson');
      case 'Phone caller':
        return t('options.communicationStyleOptions.phoneCaller');
      case 'Video chatter':
        return t('options.communicationStyleOptions.videoChatter');

      // Love language
      case 'Physical touch':
        return t('options.loveLanguageOptions.physicalTouch');
      case 'Quality time':
        return t('options.loveLanguageOptions.qualityTime');
      case 'Acts of service':
        return t('options.loveLanguageOptions.actsOfService');
      case 'Gift giving':
        return t('options.loveLanguageOptions.giftGiving');
      case 'Receiving gifts':
        return t('options.loveLanguageOptions.receivingGifts');
      case 'Words of affirmation':
        return t('options.loveLanguageOptions.wordsOfAffirmation');

      // Education level
      case 'High school':
        return t('options.educationLevelOptions.highSchool');
      case 'Some college':
        return t('options.educationLevelOptions.someCollege');
      case 'Bachelors degree':
        return t('options.educationLevelOptions.bachelorsDegree');
      case 'Doctorate degree':
        return t('options.educationLevelOptions.doctorateDegree');
      case 'Graduate degree':
        return t('options.educationLevelOptions.graduateDegree');
      case 'Associates degree':
        return t('options.educationLevelOptions.associatesDegree');

      // Has children
      case 'Yes':
        return t('options.hasChildrenOptions.yes');
      case 'Yes and I want more':
        return t('options.hasChildrenOptions.yesWantMore');
      case "Yes and I don't want more":
        return t('options.hasChildrenOptions.yesDontWantMore');
      case 'No, but I want someday':
        return t('options.hasChildrenOptions.noButWantSomeday');
      case 'No, but fine if partner has children':
        return t('options.hasChildrenOptions.noButPartnerOk');
      case "No, and I don't want any":
        return t('options.hasChildrenOptions.noDontWantAny');
      case 'No':
        return t('options.hasChildrenOptions.noSimple');

      // Political views
      case 'Very conservative':
        return t('options.politicalViewsOptions.veryConservative');
      case 'Somewhat conservative':
        return t('options.politicalViewsOptions.somewhatConservative');
      case 'Moderate':
        return t('options.politicalViewsOptions.moderate');
      case 'Somewhat liberal':
        return t('options.politicalViewsOptions.somewhatLiberal');
      case 'Very liberal':
        return t('options.politicalViewsOptions.veryLiberal');
      case 'Prefer not to say':
        return t('options.politicalViewsOptions.preferNotToSay');
      case 'I hate politics':
        return t('options.politicalViewsOptions.iHatePolitics');

      // Religion
      case 'Agnostic':
        return t('options.religionOptions.agnostic');
      case 'Atheist':
        return t('options.religionOptions.atheist');
      case 'Buddhist/Taoist':
        return t('options.religionOptions.buddhistTaoist');
      case 'Christian':
        return t('options.religionOptions.christian');
      case 'Christian/Catholic':
        return t('options.religionOptions.christianCatholic');
      case 'Christian/LDS':
        return t('options.religionOptions.christianLds');
      case 'Christian/Protestant':
        return t('options.religionOptions.christianProtestant');
      case 'Christian/Other':
        return t('options.religionOptions.christianOther');
      case 'Hindu':
        return t('options.religionOptions.hindu');
      case 'Jewish':
        return t('options.religionOptions.jewish');
      case 'Muslim/Islam':
        return t('options.religionOptions.muslimIslam');
      case 'Methodist':
        return t('options.religionOptions.methodist');
      case 'Presbyterian':
        return t('options.religionOptions.presbyterian');
      case 'Pagan':
        return t('options.religionOptions.pagan');
      case 'No religion':
        return t('options.religionOptions.noReligion');
      case 'Scientology':
        return t('options.religionOptions.scientology');
      case 'Spiritual, but not religious':
        return t('options.religionOptions.spiritualNotReligious');
      case 'Other':
        return t('options.religionOptions.other');

      // Ethnicity
      case 'Asian':
        return t('options.ethnicityOptions.asian');
      case 'Black/African Descent':
        return t('options.ethnicityOptions.blackAfricanDescent');
      case 'Caribbean':
        return t('options.ethnicityOptions.caribbean');
      case 'Caucasian/White':
        return t('options.ethnicityOptions.caucasianWhite');
      case 'East Indian':
        return t('options.ethnicityOptions.eastIndian');
      case 'Hispanic/latino':
        return t('options.ethnicityOptions.hispanicLatino');
      case 'Middle Eastern':
        return t('options.ethnicityOptions.middleEastern');
      case 'Mixed race':
        return t('options.ethnicityOptions.mixedRace');
      case 'Native American':
        return t('options.ethnicityOptions.nativeAmerican');
      case 'Pacific Islander':
        return t('options.ethnicityOptions.pacificIslander');
      case 'South Asian':
        return t('options.ethnicityOptions.southAsian');
      // 'Other' already handled above under religionOptions.other

      // Relationship status
      case 'Married':
        return t('options.relationshipStatusOptions.married');
      case 'Divorced':
        return t('options.relationshipStatusOptions.divorced');
      case 'Widowed':
        return t('options.relationshipStatusOptions.widowed');
      case 'Separated':
        return t('options.relationshipStatusOptions.separated');
      case 'Single':
        return t('options.relationshipStatusOptions.single');
      case 'In a relationship':
        return t('options.relationshipStatusOptions.inRelationship');
      // 'Prefer not to say' already covered above

      // Body type
      case 'Slim':
        return t('options.bodyTypeOptions.slim');
      case 'Athletic':
        return t('options.bodyTypeOptions.athletic');
      case 'Average':
        return t('options.bodyTypeOptions.average');
      case 'Curvy':
        return t('options.bodyTypeOptions.curvy');
      case 'Full figured':
        return t('options.bodyTypeOptions.fullFigured');
      case 'Petite':
        return t('options.bodyTypeOptions.petite');
      case 'Heavy set':
        return t('options.bodyTypeOptions.heavySet');

      // Zodiac
      case 'Aries':
        return t('options.zodiacOptions.aries');
      case 'Taurus':
        return t('options.zodiacOptions.taurus');
      case 'Gemini':
        return t('options.zodiacOptions.gemini');
      case 'Cancer':
        return t('options.zodiacOptions.cancer');
      case 'Leo':
        return t('options.zodiacOptions.leo');
      case 'Virgo':
        return t('options.zodiacOptions.virgo');
      case 'Libra':
        return t('options.zodiacOptions.libra');
      case 'Scorpio':
        return t('options.zodiacOptions.scorpio');
      case 'Sagittarius':
        return t('options.zodiacOptions.sagittarius');
      case 'Capricorn':
        return t('options.zodiacOptions.capricorn');
      case 'Aquarius':
        return t('options.zodiacOptions.aquarius');
      case 'Pisces':
        return t('options.zodiacOptions.pisces');

      default:
        return option;
    }
  };

  return (
    <View style={styles.container}>
      {question && (
        <Text weight="semibold" size={20} style={styles.question}>
          {question}
        </Text>
      )}
      <View style={styles.optionsContainer}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={layoutStyle}
            onPress={() => onSelect(option)}>
            <View style={styles.radioOuter}>
              {selectedOption === option && <View style={styles.radioInner} />}
            </View>
            <Text size={14} family="PlusJakartaSans" style={styles.optionText}>
              {getTranslatedOption(option)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default RadioButtonGroup;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#1B9EF6',
    borderRadius: vh * 4,
    padding: heightPixel(20),
    width: widthPixel(333),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  question: {
    marginBottom: heightPixel(16),
    lineHeight: font(26)
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginBottom: heightPixel(12),
  },
  optionColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: heightPixel(12),
  },
  radioOuter: {
    height: heightPixel(20),
    width: heightPixel(20),
    borderRadius: heightPixel(10),
    borderWidth: 1.5,
    borderColor: '#4da6ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: widthPixel(8),
    backgroundColor: "#D8F0FF"
  },
  radioInner: {
    height: heightPixel(10),
    width: heightPixel(10),
    borderRadius: heightPixel(5),
    backgroundColor: '#4da6ff',
  },
  optionText: {
    fontSize: 14,
    flexShrink: 1,
    flexWrap: 'wrap',
  },
});
