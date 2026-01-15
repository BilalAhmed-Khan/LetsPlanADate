import { BlurView } from '@react-native-community/blur';
import React, { FC, useState } from 'react';
import { Image, Modal, TouchableOpacity, View } from 'react-native';
import { images } from '../../../Assets/Images';
import { IDeleteModal } from '../../../Interfaces';
import { heightPixel, widthPixel } from '../../../Utils/helpers';
import Button from '../../Button';
import { HabitsSelection } from '../../HabitsSelection';
import InputField from '../../InputField';
import Text from '../../Text';
import { styles } from './styles';

export const DeleteModal: FC<IDeleteModal> = ({
  visible,
  onClose,
  heading,
  subheading,
  onPress,
}) => {
  const OPTIONS = [
    "I don't like auto-renewal",
    'Missing functionality / Features',
    'I have privacy concerns',
    'The members are rude',
    'I found someone',
    'Too many scammers / Fake profiles',
    'I am taking a break',
    'Site is too difficult to use',
    "I'm not having any luck on the site",
    'Other',
  ];
  const [otherReason, setOtherReason] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<any>({});

  const handleOptionsChange = (options: any) => {
    // Ensure we never set null, always use an object
    setSelectedOptions(options || {});
  };

  const handleSubmit = () => {
    onPress();
  };

  const isOtherSelected = !!(selectedOptions && selectedOptions['Other']);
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
              placeholder="Please specify..."
              value={otherReason}
              onChangeText={setOtherReason}
              style={{ marginTop: widthPixel(10), marginBottom: widthPixel(10) }}
              returnKeyType="done"
            />
          )}
          <Button
            text="Continue"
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
