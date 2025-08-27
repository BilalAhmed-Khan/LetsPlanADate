import { Image, TouchableOpacity, View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../../Components/Text';
import { styles } from './styles';
import { images } from '../../Assets/Images';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import { useState } from 'react';
import Dropdown from '../../Components/DropDown';

import { ViewStyle } from 'react-native';
import Row from '../../Components/Row';
import { ToggleButton } from '../../Components/ToggleButton';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';

const PrimaryLocation = () => {
  type DropdownItem = {
    id: number;
    title: string;
    style: ViewStyle;
  };

  const [selectedcountry, setCountry] = useState<DropdownItem | null>(null);
  const [check, setCheck] = useState(false);

  const Country: DropdownItem[] = [
    { id: 1, title: 'USA', style: {} },
    { id: 2, title: 'Canada', style: {} },
    { id: 3, title: 'Mexico', style: {} },
    { id: 4, title: 'UK', style: {} },
  ];
  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ marginRight: vh * 2, marginBottom: vh }}>
        <Header heading="Primary Location" headingSize={28} weight="bold" />
        <Text
          family="JosefinSans"
          weight="semibold"
          size={20}
          style={styles.text}>
          City and state you are located in
        </Text>
        <Text family="PlusJakartaSans" weight="medium" size={15}>
          Set your location so you can find matches in your area
        </Text>
      </View>
      <View style={styles.imageConatiner}>
        <Image source={images.icons.rectangle} style={styles.image} />
        <Image source={images.icons.marker} style={styles.locationMarker} />
      </View>
      <View style={styles.whiteConatiner}>
        <View style={{ width: widthPixel(293), }}>
          <InputField
            returnKeyType="done"
            name="City"
            label="City"
            placeholder="Enter city"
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
            selectedItem={selectedcountry}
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
      <Row justify="flex-start" style={{ width: '90%' }}>
        <View style={styles.assetStyle}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <ToggleButton check={check} setCheck={setCheck} />
            <TouchableOpacity>
              <Text
                size={16}
                style={styles.rememberText}
                family="JosefinSans"
                weight="semibold">
                Add Secondary Location
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Row>
      <Button
        text="Next"
        onPress={() => {
          navigate('Login');
        }}
      />
    </AppWrapper >
  );
};
export default PrimaryLocation;
