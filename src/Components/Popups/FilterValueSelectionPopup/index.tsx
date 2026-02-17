import React, { FC, useState, useEffect } from 'react';
import { Image, Modal, Switch, TouchableOpacity, View } from 'react-native';
import { images } from '../../../Assets/Images';
import { IDialoxgBox, IFilterValueSelectionPopup } from '../../../Interfaces';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, widthPixel } from '../../../Utils/helpers';
import Buttonmodal from '../../Buttonmodal';
import Row from '../../Row';
import Text from '../../Text';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import { OptionSelection } from '../../LanguageSelection';
import { childrenOptions } from '../../../Utils/data';
import { OptionsSelectionFilter } from '../../OptionsSelectionFilter';
import AppleToggle from '../../AppleToggle';
import Button from '../../Button';
import { useTranslation } from 'react-i18next';

export const FilterValueSelectionPopup: FC<IFilterValueSelectionPopup> = ({
  visible,
  // button = [{ text: 'Ok', isLoading: false }],
  onClose,
  heading,
  subheading,
  status = 'correct',
  options,
  onSelect,
  initialValue,
  initialShowIfRanOut = false,
  withinParentModal = false,
  multiSelect: multiSelectProp,
}) => {
  const { t } = useTranslation(['profile', 'common']);
  const [showIfRanOut, setShowIfRanOut] = useState(initialShowIfRanOut);
  const [selectedValues, setSelectedValues] = useState<string | string[] | null>(
    initialValue || null,
  );

  // Use explicit prop when provided; otherwise determine from heading (for EditProfile etc.)
  const isMultiSelectFilter =
    multiSelectProp !== undefined
      ? multiSelectProp
      : (heading === "What's Their Communication Style?" ||
          heading === 'Their Hobbies And Interests?' ||
          heading === "What's Their Love Language?" ||
          heading === 'Do They Have Children?' ||
          heading === 'Do They Exercise?' ||
          heading === 'Do They Have Any Pets?' ||
          heading === 'What Makes Them, Them?' ||
          heading === "What's Their Ethnicity?" ||
          heading === 'What Type Of Relationship Are They Looking For?' ||
          heading === 'What Language(s) Do They Speak?' ||
          heading === "What's Their Body Type?" ||
          heading === "What's Their Relationship Status?");

  // Update selectedValues when initialValue changes (when popup opens with new filter)
  useEffect(() => {
    setSelectedValues(initialValue || null);
  }, [initialValue, visible]);

  // Sync "show if ran out" toggle when popup opens with saved value
  useEffect(() => {
    if (visible) {
      setShowIfRanOut(initialShowIfRanOut);
    }
  }, [visible, initialShowIfRanOut]);

  const handleDone = () => {
    if (onSelect) {
      onSelect(selectedValues, showIfRanOut);
    }
    onClose();
  };

  if (!visible) {
    return null;
  }

  const getTranslatedHeading = (raw: string | undefined | null): string => {
    if (!raw) return '';
    switch (raw) {
      case 'Do They Drink?':
        return t('profile:viewProfile.questions.doYouDrink');
      case 'Do They Smoke Cigarettes?':
        return t('profile:viewProfile.questions.doYouSmokeCigarettes');
      case 'Do They Smoke Weed?':
        return t('profile:viewProfile.questions.doYouSmokeWeed');
      case 'Do They Exercise?':
        return t('profile:viewProfile.questions.doYouExercise');
      case 'Do They Have Any Pets?':
        return t('profile:viewProfile.questions.doYouHavePets');
      case 'Do They Have Children?':
        return t('profile:viewProfile.questions.hasChildren');
      case 'Their Hobbies And Interests?':
        return t('profile:viewProfile.hobbiesHeading');
      case "What's Their Communication Style?":
        return t('profile:viewProfile.questions.communicationStyle');
      case "What's Their Highest Education Level?":
        return t('profile:viewProfile.questions.educationLevel');
      case "What's Their Love Language?":
        return t('profile:viewProfile.questions.loveLanguage');
      case "What's Their Zodiac Sign?":
        return t('profile:viewProfile.questions.zodiacSign');
      case 'What Are Their Political Views?':
        return t('profile:viewProfile.questions.politicalViews');
      case "What's Their Religion?":
        return t('profile:viewProfile.questions.religion');
      case "What's Their Occupation?":
        return t('profile:viewProfile.questions.occupation');
      case "What's Their Ethnicity?":
        return t('profile:viewProfile.questions.ethnicity');
      case 'What Type Of Relationship Are They Looking For?':
        return t('profile:viewProfile.questions.relationshipType');
      case 'What Language(s) Do They Speak?':
        return t('profile:viewProfile.questions.languagesSpoken');
      case "What's Their Body Type?":
        return t('profile:viewProfile.questions.bodyType');
      case "What's Their Relationship Status?":
        return t('profile:viewProfile.questions.relationshipStatus');
      case 'What Makes Them, Them?':
        return t('profile:viewProfile.questions.whatMakesYouYou');
      default:
        return raw;
    }
  };

  const translatedHeading = getTranslatedHeading(heading);

  const content = (
    <View style={styles.absoluteStyle} pointerEvents="box-none">
      <View style={styles.modalContainer} pointerEvents="box-none">
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          pointerEvents="box-none">
          <LinearGradient
            colors={['#FFF', '#C3E8FF']}
            style={styles.dialogContainer}
            pointerEvents="auto">
            <View style={styles.firstContainer}>
              {heading && (
                <View style={styles.textStyle}>
                  <Text
                    size={26}
                    weight="medium"
                    family="JosefinSans">
                    {translatedHeading}
                  </Text>
                </View>
              )}
              <TouchableOpacity
                onPress={onClose}
                style={styles.crossContainer}>
                <Image
                  source={images.icons.cross}
                  style={{width: widthPixel(12), height: heightPixel(12)}}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.optionsContainer}>
              <OptionsSelectionFilter
                key={heading}
                data={options || []}
                title={translatedHeading}
                id={options}
                containerStyle={{
                  backgroundColor: 'transparent',
                  borderWidth: 0,
                  borderColor: 'transparent',
                  paddingHorizontal: 0,
                  paddingBottom: 0,
                }}
                length={options?.length}
                multiSelect={isMultiSelectFilter}
                initialValue={initialValue}
                onChange={selected => {
                  // Only update local state, don't call onSelect yet
                  setSelectedValues(selected);
                }}
              />

              <View style={styles.lastContainer}>
                <Switch
                  value={showIfRanOut}
                  onValueChange={() => setShowIfRanOut(prev => !prev)}
                  trackColor={{false: '#E5E5EA', true: '#34C759'}}
                  thumbColor={showIfRanOut ? '#ffffff' : '#ffffff'}
                  ios_backgroundColor="#E5E5EA"
                  style={styles.switch}
                />
                <Text
                  size={12}
                  weight="regular"
                  family="JosefinSans"
                  style={styles.lasttextStyle}>
                  {t('profile:filters.showOthersIfRunOut')}
                </Text>
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <Button
                text={t('common:buttons.done')}
                onPress={handleDone}
                style={styles.doneButton}
                rightIcon={false}
              />
            </View>
          </LinearGradient>
        </View>
      </View>
    </View>
  );

  // When used inside another Modal (e.g. FiltersPopup on iOS),
  // render as an absolute-positioned overlay instead of a nested native Modal.
  if (withinParentModal) {
    return content;
  }

  // Default behaviour: standalone native Modal (used in places like EditProfile)
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      presentationStyle="overFullScreen">
      {content}
    </Modal>
  );
};
