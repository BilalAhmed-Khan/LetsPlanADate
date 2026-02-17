import React, { FC } from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import Text from '../../Text';
import Button from '../../Button';
import { useTranslation } from 'react-i18next';
import { changeAppLanguage } from '../../../i18n/changeAppLanguage';
import { styles } from './styles';

const NAMESPACE = 'profile';

const APP_LANGUAGES = [
  { code: 'en', key: 'en' },
  { code: 'es', key: 'es' },
  { code: 'ar', key: 'ar' },
  { code: 'tr', key: 'tr' },
] as const;

interface AppLanguageModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AppLanguageModal: FC<AppLanguageModalProps> = ({
  visible,
  onClose,
}) => {
  const { t } = useTranslation(NAMESPACE);

  const handleSelect = async (code: string) => {
    onClose();
    await changeAppLanguage(code);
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
        <View style={styles.dialogContainer}>
          <Text size={22} weight="medium" family="JosefinSans" style={styles.title}>
            {t('appLanguage.title')}
          </Text>
          <View style={styles.optionsContainer}>
            {APP_LANGUAGES.map(({ code, key }) => (
              <TouchableOpacity
                key={code}
                style={styles.optionRow}
                onPress={() => handleSelect(code)}
                activeOpacity={0.7}>
                <Text size={16} family="PlusJakartaSans">
                  {t(`appLanguage.${key}`)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Button
            text={t('buttons.done', { ns: 'common' })}
            onPress={onClose}
            rightIcon={false}
          />
        </View>
      </View>
    </Modal>
  );
};
