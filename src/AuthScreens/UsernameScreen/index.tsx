import { Image } from 'react-native';
import {images} from '../../Assets/Images';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import InputField from '../../Components/InputField';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {colors} from '../../Utils/color';
import {navigate} from '../../Utils/navigation';
import { heightPixel, widthPixel } from '../../Utils/helpers';

const UsernameScreen = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}}>
      <Header
        heading="What's Your Username"
        subheading="This is how it will appear on your profile. 
You can't change this later"
        showRequired
      />
      <InputField
        returnKeyType="next"
        name="username"
        label="Username"
        placeholder="Enter Username"
        placeholderTextColor={colors.darkBlue}
        required
      />
      <Button
        text="Next"
        onPress={() => {
          navigate('DateofBirth');
        }}
      />
    </AppWrapper>
  );
};
export default UsernameScreen;
