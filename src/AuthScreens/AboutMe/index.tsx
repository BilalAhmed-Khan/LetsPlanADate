import { View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../../Components/Text';
import { styles } from './styles';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';

const AboutMe = () => {
  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <Header
        heading="About Me"
        subheading="Share a brief introduction about yourself"
      />
      <InputField
        returnKeyType="next"
        name="About"
        label="About"
        placeholder="About me"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: vh * 3,
        }}
      />
      {/* <Text
        family="JosefinSans"
        weight="semibold"
        size={16}
        style={styles.text}>
        Tell us about your ideal match
        </Text> */}
      <InputField
        returnKeyType="next"
        name="About"
        label="About My Match"
        placeholder=" Tell us about your ideal match"
        placeholderTextColor={colors.darkBlue}
        required
        multiline
        textInputContainerStyle={{
          height: heightPixel(202),
          width: widthPixel(343),
          borderRadius: vh * 3,
        }}
      />
      <Button
        text="Next"
        onPress={() => {
          navigate('OptionsScreen');
        }}
      />
    </AppWrapper>
  );
};
export default AboutMe;
