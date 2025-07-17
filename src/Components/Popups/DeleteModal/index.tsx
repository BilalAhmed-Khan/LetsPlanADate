import React, {FC, useState} from 'react';
import {
  Image,
  Modal,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {IDeleteModal, IReasonBox} from '../../../Interfaces';
import {images} from '../../../Assets/Images';
import {heightPixel, vh, vw, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';
import Text from '../../Text';
import InputField from '../../InputField';
import Button from '../../Button';
import {styles} from './styles';
import Row from '../../Row';
import { HabitsSelection } from '../../HabitsSelection';

export const DeleteModal    : FC<IDeleteModal> = ({
  visible,
  onClose,
  heading,
  subheading,
  onPress,
    }) => {
        const OPTIONS = [
                "I don't like auto-renewal",
                "Missing functionality / Features",
                "I have privacy concerns",
                "The members are rude",
                "I found someone",
                "Too many scammers / Fake profiles",
                "I am taking a break",
                "Site is too difficult to use",
                "I'm not having any luck on the site",
                 "Other",
          ];
  const [otherReason, setOtherReason] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<any>({});

  const handleSubmit = () => {
    // Collect selected reasons
    // const reasons = Object.keys(selectedOptions).filter(
    //   (key) => selectedOptions[key]
    // );
    // let finalReasons = reasons;
    // if (reasons.includes('Other') && otherReason.trim()) {
    //   finalReasons = reasons.filter(r => r !== 'Other').concat(otherReason.trim());
    // }
    // onPress(finalReasons);
    onPress();
  };

  const isOtherSelected = !!selectedOptions['Other'];
  const isSubmitEnabled =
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
            {/* Centered heading, close button at top right */}
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%'}}>
              {heading && (
                <Text
                  size={26}
                  weight="regular"
                  family="JosefinSans"
                  style={[styles.title, {textAlign: 'center', flex: 1}]}
                >
                  {heading}
                </Text>
              )}
              <TouchableOpacity onPress={onClose} style={[styles.crossContainer, {position: 'absolute', right: 0,top:heightPixel(10)}]}> 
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
              style={{textAlign: 'center', marginBottom: widthPixel(10), color: '#333'}}>
              {subheading}
            </Text>
          ) : null}

          <HabitsSelection
            data={OPTIONS}
            title=""
            onChange={setSelectedOptions}
            containerStyle={{
              backgroundColor:'transparent',
              width:'100%',
              borderWidth:0,
              borderColor:'transparent',
              borderRadius:0,
              padding:0,
              margin:0,
            }}
            optionListStyle={{flexDirection: 'column', flexWrap: 'nowrap'}}
            optionItemStyle={{width: '100%'}}
          />
          {isOtherSelected && (
            <InputField
              placeholder="Please specify..."
              value={otherReason}
              onChangeText={setOtherReason}
              style={{marginTop: widthPixel(10), marginBottom: widthPixel(10)}}
              returnKeyType="done"
            />
          )}
          <Button
            text="Continue"
            onPress={handleSubmit}
            disabled={!isSubmitEnabled}
            style={{marginTop: widthPixel(10)}}
          />
        </View>
      </View>
    </Modal>
  );
};
