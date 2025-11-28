import { BlurView } from '@react-native-community/blur';
import React, { FC, useState, useEffect } from 'react';
import { Image, Modal, TouchableOpacity, View, ScrollView } from 'react-native';
import { images } from '../../../Assets/Images';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import Text from '../../Text';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import InputField from '../../InputField';
import Button from '../../Button';
import Dropdown from '../../DropDown';

type DropdownItem = {
  id: number;
  title: string;
  style: object;
};

interface ILocationInputModal {
  visible: boolean;
  onClose: () => void;
  heading: string;
  initialValues?: {
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
    address?: string;
  };
  onSave: (values: {
    city: string;
    state: string;
    zipCode: string;
    country: string;
    address: string;
  }) => Promise<void>;
}

const Country: DropdownItem[] = [
  { id: 1, title: 'USA', style: {} },
  { id: 2, title: 'Canada', style: {} },
  { id: 3, title: 'Mexico', style: {} },
  { id: 4, title: 'UK', style: {} },
  { id: 5, title: 'Australia', style: {} },
  { id: 6, title: 'Germany', style: {} },
  { id: 7, title: 'France', style: {} },
  { id: 8, title: 'Spain', style: {} },
  { id: 9, title: 'Italy', style: {} },
  { id: 10, title: 'Other', style: {} },
];

export const LocationInputModal: FC<ILocationInputModal> = ({
  visible,
  onClose,
  heading,
  initialValues = {},
  onSave,
}) => {
  const [city, setCity] = useState<string>(initialValues.city || '');
  const [state, setState] = useState<string>(initialValues.state || '');
  const [zipCode, setZipCode] = useState<string>(initialValues.zipCode || '');
  const [address, setAddress] = useState<string>(initialValues.address || '');
  const [selectedCountry, setSelectedCountry] = useState<DropdownItem | null>(
    initialValues.country
      ? Country.find(c => c.title === initialValues.country) || null
      : null
  );

  // Update values when initialValues change (when popup opens with new values)
  useEffect(() => {
    setCity(initialValues.city || '');
    setState(initialValues.state || '');
    setZipCode(initialValues.zipCode || '');
    setAddress(initialValues.address || '');
    setSelectedCountry(
      initialValues.country
        ? Country.find(c => c.title === initialValues.country) || null
        : null
    );
  }, [initialValues, visible]);

  const handleSave = async () => {
    try {
      // Save location data - onSave is async, so await it
      await onSave({
        city: city || '',
        state: state || '',
        zipCode: zipCode || '',
        country: selectedCountry?.title || '',
        address: address || '',
      });
      // Modal will be closed by parent component after successful save
    } catch (error) {
      console.error('Error saving location:', error);
      // Keep modal open on error so user can retry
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
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            <InputField
              placeholder="Enter address"
              value={address}
              onChangeText={setAddress}
              label="Address"
              containerStyle={styles.inputFieldContainer}
              returnKeyType="next"
            />

            <InputField
              placeholder="Enter city"
              value={city}
              onChangeText={setCity}
              label="City"
              containerStyle={styles.inputFieldContainer}
              returnKeyType="next"
            />

            <InputField
              placeholder="Enter state"
              value={state}
              onChangeText={setState}
              label="State"
              containerStyle={styles.inputFieldContainer}
              returnKeyType="next"
            />

            <InputField
              placeholder="Enter zip code"
              value={zipCode}
              onChangeText={setZipCode}
              label="Zip Code"
              containerStyle={styles.inputFieldContainer}
              keyboardType="numeric"
              returnKeyType="next"
            />

            <Dropdown
              label="Country"
              items={Country}
              selectedItem={selectedCountry}
              onItemSelect={setSelectedCountry}
              placeholder="Select country"
              style={styles.dropdownStyle}
            />
          </ScrollView>

          <View style={styles.buttonContainer}>
            <Button
              text="Done"
              onPress={() => {
                console.log('Location Done button pressed');
                handleSave();
              }}
              style={styles.doneButton}
              rightIcon={false}
            />
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
};

