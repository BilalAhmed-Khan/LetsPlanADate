import { BlurView } from '@react-native-community/blur';
import React, { FC, useMemo, useState } from 'react';
import { Image, Modal, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { images } from '../../../Assets/Images';
import { IDeleteModal } from '../../../Interfaces';
import { heightPixel, widthPixel } from '../../../Utils/helpers';
import Button from '../../Button';
import { HabitsSelection } from '../../HabitsSelection';
import InputField from '../../InputField';
import Text from '../../Text';
import { styles } from './styles';

const REASON_KEYS = [
  'settings.reasonOptions.autoRenewal',
  'settings.reasonOptions.missingFunctionality',
  'settings.reasonOptions.privacyConcerns',
  'settings.reasonOptions.membersRude',
  'settings.reasonOptions.foundSomeone',
  'settings.reasonOptions.tooManyScammers',
  'settings.reasonOptions.takingBreak',
  'settings.reasonOptions.siteTooDifficult',
  'settings.reasonOptions.notHavingLuck',
  'settings.reasonOptions.other',
];

export const DeleteModal: FC<IDeleteModal> = ({
  visible,
  onClose,
  heading,
  subheading,
  onPress,
}) => {
  const { t } = useTranslation('profile');
  const OPTIONS = useMemo(() => REASON_KEYS.map(key => t(key)), [t]);
  const otherLabel = t('settings.reasonOptions.other');
  const [otherReason, setOtherReason] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<any>({});

  const handleOptionsChange = (options: any) => {
    setSelectedOptions(options || {});
  };

  const handleSubmit = () => {
    onPress();
  };

  const isOtherSelected = !!(selectedOptions && selectedOptions[otherLabel]);
  const isSubmitEnabled =
    selectedOptions &&
    Object.values(selectedOptions).some(Boolean) &&
    (!isOtherSelected || (isOtherSelected && otherReason.trim()));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <View style={styles.dialogContainer}>
          <View style={styles.headerRow}>
            <View
              style={{
                width: '100%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
              {heading && (
                <Text
                  size={26}
                  weight="regular"
                  family="JosefinSans"
                  style={[styles.title, { textAlign: 'left', flex: 1 }]}>
                  {heading}
                </Text>
              )}

              <TouchableOpacity
                onPress={onClose}
                style={[
                  styles.crossContainer,
                  {
                    position: 'absolute',
                    right: widthPixel(-15),
                    top: heightPixel(7),
                  },
                ]}>
                <Image
                  source={images.icons.cross}
                  style={{
                    width: widthPixel(15),
                    height: heightPixel(15),
                    resizeMode: 'contain',
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>

          {subheading ? (
            <Text
              size={16}
              family="JosefinSans"
              style={{
                color: '#333',
                textAlign: 'center',
                marginBottom: widthPixel(10),
              }}>
              {subheading}
            </Text>
          ) : null}

          <HabitsSelection
            data={OPTIONS}
            title=""
            onChange={handleOptionsChange}
            containerStyle={{
              width: '100%',
              paddingVertical: 0,
              paddingHorizontal: 0,
              marginTop: widthPixel(5),
              borderColor: 'transparent',
              backgroundColor: 'transparent',
            }}
            optionListStyle={{ flexDirection: 'column', flexWrap: 'nowrap' }}
            optionItemStyle={{ width: '100%' }}
          />
          {isOtherSelected && (
            <InputField
              placeholder={t('settings.reasonOptions.pleaseSpecify')}
              value={otherReason}
              onChangeText={setOtherReason}
              style={{ marginTop: widthPixel(10), marginBottom: widthPixel(10) }}
              returnKeyType="done"
            />
          )}
          <Button
            text={t('settings.reasonOptions.continue')}
            onPress={handleSubmit}
            disabled={!isSubmitEnabled}
            style={{ marginTop: widthPixel(10) }}
            rightIcon
          />
        </View>
      </View>
    </Modal>
  );
};
