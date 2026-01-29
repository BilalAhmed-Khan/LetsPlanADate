import { BlurView } from '@react-native-community/blur';
import React, { FC, useState, useEffect, useRef } from 'react';
import { Image, Modal, TouchableOpacity, View, ScrollView, Platform, Keyboard } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { images } from '../../../Assets/Images';
import { colors } from '../../../Utils/color';
import { heightPixel, vh, vw, widthPixel } from '../../../Utils/helpers';
import Text from '../../Text';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import InputField from '../../InputField';
import Button from '../../Button';
import Dropdown from '../../DropDown';
import PlacesAutocompleteDropdown from '../../PlacesAutocompleteDropdown';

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
    latitude?: number;
    longitude?: number;
  };
  onSave: (values: {
    city: string;
    state: string;
    zipCode: string;
    country: string;
    address: string;
    latitude: number;
    longitude: number;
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

const GOOGLE_PLACES_API_KEY = 'AIzaSyCPjswVN671cE2z_BKhoBeWZ0CyUKFgddw';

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
  const [region, setRegion] = useState<Region>({
    latitude: initialValues.latitude ?? 37.78825,
    longitude: initialValues.longitude ?? -122.4324,
    latitudeDelta: 0.015,
    longitudeDelta: 0.0121,
  });
  const mapRef = useRef<MapView>(null);

  // Handle place selection from Google Autocomplete
  const handlePlaceSelect = (data: { description: string; place_id: string }, details: any) => {
    Keyboard.dismiss();

    if (!details) {
      if (data?.description) {
        setAddress(data.description);
      }
      return;
    }

    try {
      const { geometry, address_components, formatted_address } = details;

      if (geometry?.location && mapRef.current) {
        const newRegion: Region = {
          latitude: geometry.location.lat,
          longitude: geometry.location.lng,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        };
        mapRef.current.animateToRegion(newRegion, 1000);
        setRegion(newRegion);
      }

      let cityName = '';
      let stateName = '';
      let zip = '';
      let countryName = '';

      (address_components || []).forEach((component: any) => {
        const types = component.types || [];
        if (!cityName) {
          if (types.includes('locality')) cityName = component.long_name;
          else if (types.includes('administrative_area_level_2')) cityName = component.long_name;
          else if (types.includes('sublocality') || types.includes('sublocality_level_1')) cityName = component.long_name;
        }
        if (types.includes('administrative_area_level_1')) {
          stateName = component.short_name || component.long_name;
        }
        if (types.includes('postal_code')) zip = component.long_name;
        if (types.includes('country')) countryName = component.long_name;
      });

      setAddress(formatted_address || data?.description || '');
      setCity(cityName);
      setState(stateName);
      setZipCode(zip);

      if (countryName) {
        const found = Country.find(c => c.title === countryName);
        setSelectedCountry(found || { id: 0, title: countryName, style: {} });
      }
    } catch (err) {
      console.warn('Place selection error:', err);
    }
  };

  // Update values when initialValues change (when popup opens with new values)
  useEffect(() => {
    setCity(initialValues.city || '');
    setState(initialValues.state || '');
    setZipCode(initialValues.zipCode || '');
    setAddress(initialValues.address || '');
    if (typeof initialValues.latitude === 'number' && typeof initialValues.longitude === 'number') {
      setRegion(prev => ({
        ...prev,
        latitude: initialValues.latitude as number,
        longitude: initialValues.longitude as number,
      }));
    }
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
        latitude: region.latitude,
        longitude: region.longitude,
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

          <View style={styles.mapContainer}>
            <MapView
              ref={mapRef}
              provider={Platform.OS === 'ios' ? undefined : PROVIDER_GOOGLE}
              style={styles.map}
              region={region}
            >
              <Marker
                image={images.icons.marker}
                coordinate={{
                  latitude: region.latitude,
                  longitude: region.longitude,
                }}
              />
            </MapView>
          </View>

          {/* Address autocomplete outside ScrollView so dropdown overlays City/State and isn't clipped */}
          <View style={[styles.inputFieldContainer, styles.addressAutocompleteWrapper]}>
            <PlacesAutocompleteDropdown
              apiKey={GOOGLE_PLACES_API_KEY}
              placeholder="Enter city or address"
              label="Address"
              value={address}
              onPlaceSelect={handlePlaceSelect}
              textInputContainerStyle={styles.placesInputStyle}
              placeholderTextColor={colors.darkBlue}
              debounce={300}
              blurDelayMs={350}
            />
          </View>

          <ScrollView
            style={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled={Platform.OS === 'android'}
          >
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

