import React from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import Text from '../Text';
import {images} from '../../Assets/Images';
import {colors} from '../../Utils/color';
import {vh, vw} from '../../Utils/helpers';
import { useTranslation } from 'react-i18next';

interface FiltersOptionProps {
  value: string;
  onPress?: () => void;
}

const FiltersOption: React.FC<FiltersOptionProps> = ({value, onPress}) => {
  const { t } = useTranslation('profile');

  const getTranslatedLabel = (v: string): string => {
    switch (v) {
      case 'Do they drink?':
        return t('viewProfile.questions.doYouDrink');
      case 'Do they smoke cigarettes?':
        return t('viewProfile.questions.doYouSmokeCigarettes');
      case 'Do they smoke weed?':
        return t('viewProfile.questions.doYouSmokeWeed');
      case 'Do they exercise?':
        return t('viewProfile.questions.doYouExercise');
      case 'Do they have any pets?':
        return t('viewProfile.questions.doYouHavePets');
      case 'Do they have children?':
        return t('viewProfile.questions.hasChildren');
      case 'Their Hobbies and Interests?':
        return t('viewProfile.hobbiesHeading');
      case "What's their communication style?":
        return t('viewProfile.questions.communicationStyle');
      case "What's their highest education level?":
        return t('viewProfile.questions.educationLevel');
      case "What's their love language?":
        return t('viewProfile.questions.loveLanguage');
      case "What's their zodiac sign?":
        return t('viewProfile.questions.zodiacSign');
      case 'What are their political views?':
        return t('viewProfile.questions.politicalViews');
      case "What's their religion?":
        return t('viewProfile.questions.religion');
      case "What's their occupation?":
        return t('viewProfile.questions.occupation');
      case "What's their ethnicity?":
        return t('viewProfile.questions.ethnicity');
      case 'What type of relationship are they looking for?':
        return t('viewProfile.questions.relationshipType');
      case 'What language(s) do they speak?':
        return t('viewProfile.questions.languagesSpoken');
      case "What's their body type?":
        return t('viewProfile.questions.bodyType');
      case "What's their relationship status?":
        return t('viewProfile.questions.relationshipStatus');
      case 'What makes them, them?':
        return t('viewProfile.questions.whatMakesYouYou');
      default:
        return v;
    }
  };

  return (
    <View style={{marginTop: vh * 1, marginLeft: vw * 3}}>
      <Text size={18} weight="regular">
        {getTranslatedLabel(value)}
      </Text>

      <TouchableOpacity
        style={{
          borderColor: colors.borderCircle,
          borderWidth: 1,
          width: '90%',
          borderRadius: vw * 3,
          paddingHorizontal: vw * 3,
          paddingVertical: vh * 1.5,
          marginVertical: vh * 1.5,
          backgroundColor: 'white',
          flexDirection: 'row',
        }}
        onPress={onPress}>
        <Image
          source={images.icons.plus}
          style={{width: vw * 4, height: vh * 2, marginTop: vh * 0.3}}
        />
        <Text weight="semibold" size={14} style={{marginLeft: vw * 2}}>
          {t('filters.addThisToFilter')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default FiltersOption;
