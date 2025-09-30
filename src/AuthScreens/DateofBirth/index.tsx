import { View } from 'react-native';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import InputField from '../../Components/InputField';
import Row from '../../Components/Row';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { colors } from '../../Utils/color';
import { vh } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';

const DateofBirth = () => {
  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>
      <View style={{ marginLeft: vh, width: '100%' }}>
        <Header
          heading="Your Birth Date"
          subheading="Your profile will show your age not your date of birth"
          subheadingSize={17}
          showRequired
        />
      </View>

      <Row style={{ marginVertical: 20 }}>
        <InputField
          returnKeyType="next"
          name="month"
          label="Birth Date"
          placeholder="MM"
          placeholderTextColor={colors.darkBlue}
          required
          textInputContainerStyle={{ width: '100%' }}
          containerStyle={{ width: '30%', marginRight: 10, marginTop: -vh * 1.5 }}
          keyboardType="name-phone-pad"
        />
        <InputField
          returnKeyType="next"
          name="day"
          label=" "
          placeholder="DD"
          placeholderTextColor={colors.darkBlue}
          // required
          textInputContainerStyle={{ width: '100%' }}
          containerStyle={{ width: '30%', marginRight: 10, marginTop: -vh * 1.5 }}
          // containerStyle={{width: '30%', marginRight: 10}}
          keyboardType="name-phone-pad"
        />
        <InputField
          returnKeyType="next"
          label=" "
          name="year"
          placeholder="YYYY"
          placeholderTextColor={colors.darkBlue}
          // required
          textInputContainerStyle={{ width: '100%' }}
          containerStyle={{ width: '30%', marginRight: 10, marginTop: -vh * 1.5 }}
          // containerStyle={{width: '30%'}}
          keyboardType="name-phone-pad"
        />
      </Row>

      <Button
        text="Next"
        onPress={() => {
          navigate('GenderScreen');
        }}
      />
    </AppWrapper>
  );
};

export default DateofBirth;
