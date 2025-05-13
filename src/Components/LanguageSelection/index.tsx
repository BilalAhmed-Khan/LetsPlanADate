import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {vh} from '../../Utils/helpers';
import {ToggleButton} from '../ToggleButton';
import Text from '../Text';

interface LanguageSelectionProps {
  onLanguagesChange: (selected: Record<string, boolean>) => void;
}

export const LanguageSelection: React.FC<LanguageSelectionProps> = ({
  onLanguagesChange,
}) => {
  const [selectedLanguages, setSelectedLanguages] = useState<
    Record<string, boolean>
  >({});

  const languages = [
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

  const handleLanguageToggle = (language: string): void => {
    const newSelectedLanguages: Record<string, boolean> = {
      ...selectedLanguages,
      [language]: !selectedLanguages[language],
    };
    setSelectedLanguages(newSelectedLanguages);
    onLanguagesChange(newSelectedLanguages);
  };

  return (
    <View style={styles.container}>
      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={styles.question}>
        What languages do you speak?
      </Text>
      <View style={styles.languageList}>
        {languages.map(language => (
          <View key={language} style={styles.languageItem}>
            <ToggleButton
              check={selectedLanguages[language] || false}
              setCheck={() => handleLanguageToggle(language)}
            />
            <Text
              size={14}
              family="PlusJakartaSans"
              style={styles.languageText}>
              {language}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#1B9EF6',
    borderRadius: vh * 4,
  },
  question: {
    marginBottom: 16,
  },
  languageList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  languageItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  languageText: {
    marginLeft: 10,
  },
});
