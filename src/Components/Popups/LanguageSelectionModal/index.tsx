import { BlurView } from '@react-native-community/blur';
import React, { FC, useState, useEffect } from 'react';
import { Image, Modal, TouchableOpacity, View, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { images } from '../../../Assets/Images';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import Text from '../../Text';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import Button from '../../Button';
import { OptionButton } from '../../OptionButton';

interface ILanguageSelectionModal {
  visible: boolean;
  onClose: () => void;
  heading: string;
  initialValue?: string[];
  onSave: (languages: string[]) => void;
}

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

export const LanguageSelectionModal: FC<ILanguageSelectionModal> = ({
  visible,
  onClose,
  heading,
  initialValue = [],
  onSave,
}) => {
  const { t } = useTranslation('common');
  const [selectedLanguages, setSelectedLanguages] = useState<Record<string, boolean>>({});
  const [key, setKey] = useState(0); // Key to force re-render

  // Initialize selected languages when modal opens
  useEffect(() => {
    if (visible) {
      const langMap: Record<string, boolean> = {};
      if (initialValue && initialValue.length > 0) {
        // For single-select behavior, only respect the first initial value
        const firstLang = initialValue[0];
        if (firstLang) {
          langMap[firstLang] = true;
        }
      }
      setSelectedLanguages(langMap);
      setKey(prev => prev + 1); // Force re-render
    }
  }, [visible, initialValue]);

  const handleSave = () => {
    const selectedArray = Object.keys(selectedLanguages).filter(lang => selectedLanguages[lang]);
    if (selectedArray.length > 0) {
      onSave(selectedArray);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <LinearGradient colors={['#FFF', '#C3E8FF']} style={styles.dialogContainer}>
          <View style={styles.firstContainer}>
            {heading && (
              <View style={styles.textStyle}>
                <Text
                  size={26}
                  weight="medium"
                  family="JosefinSans">
                  {heading}
                </Text>
              </View>
            )}
            <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
              <Image
                source={images.icons.cross}
                style={{ width: widthPixel(12), height: heightPixel(12) }}
              />
            </TouchableOpacity>
          </View>

          <ScrollView 
            style={styles.optionsContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            key={key}>
            <LanguageSelection
              data={LANGUAGE_OPTIONS}
              selectedLanguages={selectedLanguages}
              onSelectionChange={setSelectedLanguages}
              title={t('languageModal.whatLanguagesSpeak')}
            />
          </ScrollView>

          <View style={styles.buttonContainer}>
            <Button
              text={t('buttons.done')}
              onPress={handleSave}
              style={styles.doneButton}
              rightIcon={false}
            />
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
};

// Internal component that manages its own state with initial values
const LanguageSelection: React.FC<{
  data: string[];
  selectedLanguages: Record<string, boolean>;
  onSelectionChange: (selected: Record<string, boolean>) => void;
  title: string;
}> = ({ data, selectedLanguages, onSelectionChange, title }) => {
  const [internalSelected, setInternalSelected] = useState<Record<string, boolean>>(selectedLanguages);
  useEffect(() => {
    setInternalSelected(selectedLanguages);
  }, [selectedLanguages]);

  const handleSelect = (option: string): void => {
    // Enforce single-select: selecting an option will select only that one
    const updated: Record<string, boolean> = {
      [option]: true,
    };
    setInternalSelected(updated);
    onSelectionChange(updated);
  };

  return (
    <View style={styles.selectionContainer}>
      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={styles.title}>
        {title}
      </Text>
      <View style={styles.optionList}>
        {data.map((option: string) => {
          const isChecked = internalSelected[option] || false;

          return (
            <View key={option} style={styles.optionItem}>
              <View style={styles.optionButton}>
                <OptionButton
                  check={isChecked}
                  setCheck={() => handleSelect(option)}
                />
                <TouchableOpacity
                  onPress={() => handleSelect(option)}
                  activeOpacity={0.7}
                  style={{ flex: 1 }}>
                  <Text
                    size={14}
                    family="PlusJakartaSans"
                    style={styles.optionText}>
                    {option}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

