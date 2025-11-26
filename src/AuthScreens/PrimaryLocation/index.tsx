import { Platform, TouchableOpacity, View, PermissionsAndroid, Keyboard } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import Text from '../../Components/Text';
import { styles } from './styles';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import { useEffect, useState, useRef } from 'react';
import Dropdown from '../../Components/DropDown';
import Row from '../../Components/Row';
import { ToggleButton } from '../../Components/ToggleButton';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

const PrimaryLocation = () => {
  type DropdownItem = {
    id: number;
    title: string;
  };

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const mapRef = useRef<MapView>(null);

  const [selectedCountry, setCountry] = useState<DropdownItem | null>(null);
  const [check, setCheck] = useState(false);
  const [region, setRegion] = useState<Region>({
    latitude: 37.78825, // fallback default
    longitude: -122.4324,
    latitudeDelta: 0.015,
    longitudeDelta: 0.0121,
  });

  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [address, setAddress] = useState('');
  const isUpdatingFromAutocompleteRef = useRef(false);
  const placesAutocompleteRef = useRef<any>(null);

  const Country: DropdownItem[] = [
    { id: 1, title: 'USA' },
    { id: 2, title: 'Canada' },
    { id: 3, title: 'Mexico' },
    { id: 4, title: 'UK' },
  ];

  // Request location permission (Android only)
  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  // Google Places API Key - Retrieved from AndroidManifest.xml
  // This is the same key used for Google Maps in your app
  const GOOGLE_PLACES_API_KEY = 'AIzaSyCPjswVN671cE2z_BKhoBeWZ0CyUKFgddw';

  // Fetch place details manually if needed
  const fetchPlaceDetails = async (placeId: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_PLACES_API_KEY}&fields=geometry,address_components,formatted_address,name`,
      );
      const result = await response.json();
      return result.result;
    } catch (error) {
      console.error('Error fetching place details:', error);
      return null;
    }
  };

  // Handle place selection from Google Autocomplete
  const handlePlaceSelect = async (data: any, details: any) => {
    // Dismiss keyboard to close dropdown
    Keyboard.dismiss();

    // If details aren't available, fetch them manually using place_id
    if (!details && data?.place_id) {
      details = await fetchPlaceDetails(data.place_id);
    }

    if (!details) {
      console.warn('Could not fetch place details');
      // Still set the address text from data so user sees what was selected
      if (data?.description) {
        setAddress(data.description);
        if (placesAutocompleteRef.current?.setAddressText) {
          placesAutocompleteRef.current.setAddressText(data.description);
        }
      }
      return;
    }

    try {
      isUpdatingFromAutocompleteRef.current = true;
      const { geometry, address_components, formatted_address } = details;

      // Update map region to selected location using animateToRegion to prevent flashing
      if (geometry?.location && mapRef.current) {
        const newRegion: Region = {
          latitude: geometry.location.lat,
          longitude: geometry.location.lng,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        };
        
        // Use animateToRegion instead of setRegion to prevent feedback loop
        mapRef.current.animateToRegion(newRegion, 1000);
        
        // Update region state after animation starts
        setRegion(newRegion);
      }

      // Extract address components
      let cityName = '';
      let state = '';
      let zip = '';
      let countryName = '';

      address_components.forEach((component: any) => {
        const types = component.types;

        // City extraction - try multiple types
        if (!cityName) {
          if (types.includes('locality')) {
            cityName = component.long_name;
          } else if (types.includes('administrative_area_level_2')) {
            cityName = component.long_name;
          } else if (types.includes('sublocality') || types.includes('sublocality_level_1')) {
            cityName = component.long_name;
          }
        }

        // State extraction
        if (types.includes('administrative_area_level_1')) {
          state = component.short_name || component.long_name;
        }

        // Zip code extraction
        if (types.includes('postal_code')) {
          zip = component.long_name;
        }

        // Country extraction
        if (types.includes('country')) {
          countryName = component.long_name;
        }
      });

      // Update form fields
      setAddress(formatted_address || '');
      setCity(cityName);
      setStateName(state);
      setZipCode(zip);

      // Ensure the autocomplete input shows the selected address text
      if (placesAutocompleteRef.current?.setAddressText) {
        placesAutocompleteRef.current.setAddressText(
          formatted_address || data?.description || '',
        );
      }

      // Update country dropdown
      if (countryName) {
        const found = Country.find(c => c.title === countryName);
        if (found) {
          setCountry(found);
        } else {
          setCountry({ id: 0, title: countryName });
        }
      }

      // Ensure the autocomplete input shows the selected address text
      if (placesAutocompleteRef.current?.setAddressText) {
        placesAutocompleteRef.current.setAddressText(
          formatted_address || data?.description || '',
        );
      }

      // Close dropdown via keyboard blur; component will hide list
      Keyboard.dismiss();

      // Reset flag after animation completes
      setTimeout(() => {
        isUpdatingFromAutocompleteRef.current = false;
      }, 1500);
    } catch (err) {
      console.log('Place Selection Error:', err);
      isUpdatingFromAutocompleteRef.current = false;
    }
  };

  // Reverse Geocode (for map drag updates)
  const reverseGeocode = async (latitude: number, longitude: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
      );

      const data = await res.json();

      if (data.address) {
        setCity(
          data.address.city ||
          data.address.town ||
          data.address.village ||
          data.address.county ||
          data.address.municipality ||
          ''
        );
        setStateName(
          data.address.state ||
          data.address.region ||
          data.address.state_district ||
          ''
        );
        setZipCode(data.address.postcode || '');

        if (data.address.country) {
          const found = Country.find(c => c.title === data.address.country);
          if (found) setCountry(found);
          else setCountry({ id: 0, title: data.address.country });
        }
      }
    } catch (err) {
      console.log('Reverse Geocoding Error:', err);
    }
  };

  useEffect(() => {
    const getLocation = async () => {
      const hasPermission = await requestPermission();
      if (!hasPermission) return;

      Geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;
          const newRegion: Region = {
            latitude,
            longitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
          };
          
          // Use animateToRegion for initial location too to prevent flashing
          if (mapRef.current) {
            mapRef.current.animateToRegion(newRegion, 500);
          }
          setRegion(newRegion);
          reverseGeocode(latitude, longitude);
        },
        error => {
          console.log('Error getting location:', error);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    };

    getLocation();
  }, []);

  const handleSubmit = async () => {
    const payload = {
      address: {
        address: address || `${city}, ${stateName}`,
        city: city,
        state: stateName,
        zipCode: zipCode,
        country: selectedCountry?.title || '',
        latitude: region.latitude,
        longitude: region.longitude,
        type: check ? 'secondary' : 'primary',
      },
    };

    try {
      const response = await updateProfile(payload);
      if (response?.data?.status) {
        navigate('Login');
      }
    } catch (error) {
      console.log('Update profile error:', error);
    }
  };

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ marginRight: vh * 2, marginBottom: vh }}>
        <Header heading="Primary Location" headingSize={28} weight="bold" />
        <Text family="JosefinSans" weight="semibold" size={20} style={styles.text}>
          City and state you are located in
        </Text>
        <Text family="PlusJakartaSans" weight="medium" size={15}>
          Set your location so you can find matches in your area
        </Text>
      </View>

      {/* MAP */}
      <View style={styles.imageConatiner}>
        <MapView
          ref={mapRef}
          provider={Platform.OS === 'ios' ? undefined : PROVIDER_GOOGLE}
          style={styles.imageConatiner}
          region={region}
          onRegionChangeComplete={newRegion => {
            // Only update and reverse geocode if not updating from autocomplete
            // This prevents the flashing/feedback loop when autocomplete updates the map
            if (!isUpdatingFromAutocompleteRef.current) {
              setRegion(newRegion);
              reverseGeocode(newRegion.latitude, newRegion.longitude);
            }
          }}
        >
          <Marker
            image={images.icons.marker}
            coordinate={{
              latitude: region.latitude,
              longitude: region.longitude,
            }}
            style={styles.locationMarker}
          />
        </MapView>
      </View>

      {/* FORM */}
      <View style={styles.whiteConatiner}>
        <View style={{ width: widthPixel(293) }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <Text
              family="JosefinSans"
              size={14}
              weight="bold"
              style={{ 
                fontSize: 14,
                color: '#333333',
                marginTop: vh * 0.3,
                marginLeft: vh,
                marginVertical: vh * 0.4,
              }}>
              Address
            </Text>
          </View>
          <GooglePlacesAutocomplete
            ref={placesAutocompleteRef}
            placeholder="Enter city or address"
            onPress={(data, details = null) => {
              handlePlaceSelect(data, details);
            }}
            query={{
              key: GOOGLE_PLACES_API_KEY,
              language: 'en',
            }}
            fetchDetails={true}
            textInputProps={{
              placeholderTextColor: colors.darkBlue,
              returnKeyType: 'search',
            }}
            suppressDefaultStyles={false}
            styles={{
              container: {
                flex: 0,
                width: widthPixel(293),
              },
              textInputContainer: {
                width: widthPixel(293),
                height: heightPixel(48),
                borderColor: '#C2CEEE',
                borderWidth: 3,
                borderRadius: 30,
                paddingHorizontal: 0,
                backgroundColor: 'transparent',
              },
              textInput: {
                height: heightPixel(42),
                fontSize: 16,
                paddingLeft: vw * 3,
                color: colors.darkBlue,
                backgroundColor: 'transparent',
              },
              listView: {
                backgroundColor: '#FFFFFF',
                borderColor: '#C2CEEE',
                borderWidth: 1,
                borderRadius: 5,
                marginTop: 5,
                maxHeight: 200,
                zIndex: 1000,
              },
              row: {
                padding: 10,
                height: 44,
              },
              separator: {
                height: 1,
                backgroundColor: '#C2CEEE',
              },
            }}
            enablePoweredByContainer={false}
            debounce={300}
            renderDescription={(row) => row.description || row.formatted_address || row.name}
          />
        </View>

        <View style={{ width: widthPixel(293) }}>
          <InputField
            returnKeyType="done"
            name="City"
            label="City"
            placeholder="Enter city"
            value={city}
            onChangeText={setCity}
            placeholderTextColor={colors.darkBlue}
            textInputContainerStyle={{
              width: widthPixel(293),
              height: heightPixel(48),
              borderColor: '#C2CEEE',
              borderWidth: 3,
            }}
          />
        </View>

        <View style={{ width: widthPixel(293) }}>
          <InputField
            returnKeyType="done"
            name="State"
            label="State"
            placeholder="Enter state"
            value={stateName}
            onChangeText={setStateName}
            placeholderTextColor={colors.darkBlue}
            textInputContainerStyle={{
              width: widthPixel(293),
              height: heightPixel(48),
              borderColor: '#C2CEEE',
              borderWidth: 3,
            }}
          />
        </View>

        <View style={{ width: widthPixel(293) }}>
          <InputField
            returnKeyType="done"
            name="ZipCode"
            label="Zip Code"
            placeholder="Enter zip code"
            value={zipCode}
            onChangeText={setZipCode}
            placeholderTextColor={colors.darkBlue}
            textInputContainerStyle={{
              width: widthPixel(293),
              height: heightPixel(48),
              borderColor: '#C2CEEE',
              borderWidth: 3,
            }}
          />
        </View>

        <View style={{ width: widthPixel(293) }}>
          <Dropdown
            required={false}
            label="Country"
            items={Country}
            selectedItem={selectedCountry}
            onItemSelect={item => setCountry(item)}
            placeholder="Select country"
            style={{
              width: widthPixel(293),
              height: heightPixel(48),
              marginRight: vh * 3,
              borderColor: '#C2CEEE',
              borderWidth: 3,
            }}
          />
        </View>
      </View>

      {/* Toggle Secondary Location */}
      <Row justify="flex-start" style={{ width: '90%' }}>
        <View style={styles.assetStyle}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ToggleButton check={check} setCheck={setCheck} />
            <TouchableOpacity>
              <Text
                size={16}
                style={styles.rememberText}
                family="JosefinSans"
                weight="semibold"
              >
                Add Secondary Location
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Row>

      <Button text="Next" onPress={handleSubmit} isLoading={isLoading} />
    </AppWrapper>
  );
};

export default PrimaryLocation;
