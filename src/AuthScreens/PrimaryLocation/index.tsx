import { Platform, TouchableOpacity, View, PermissionsAndroid } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../../Components/Text';
import { styles } from './styles';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import { useEffect, useState } from 'react';
import Dropdown from '../../Components/DropDown';
import Row from '../../Components/Row';
import { ToggleButton } from '../../Components/ToggleButton';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { useUpdateProfileMutation } from '../../Redux/Apis/User';

const PrimaryLocation = () => {
  type DropdownItem = {
    id: number;
    title: string;
  };

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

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

  // Reverse Geocode
  const reverseGeocode = async (latitude: number, longitude: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
      );
      console.log(res);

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
          setRegion(prev => ({
            ...prev,
            latitude,
            longitude,
          }));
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
        address: `${city}, ${stateName}`,
        city: city,
        state: stateName,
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
          provider={Platform.OS === 'ios' ? undefined : PROVIDER_GOOGLE}
          style={styles.imageConatiner}
          region={region}
          onRegionChangeComplete={newRegion => {
            setRegion(newRegion);
            reverseGeocode(newRegion.latitude, newRegion.longitude);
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
              marginBottom: vh,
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
