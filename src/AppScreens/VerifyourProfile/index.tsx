import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import Button from '../../Components/Button';

const VerifyYourProfile = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}}>
      <View>
        <Header
          heading="Verify Your Profile"
          headingSize={20}
          weight="semibold"
        />
      </View>
      <View style={styles.container}>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor.
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor. Cum sociis
          natoque penatibus et magnis dis parturient montes, nascetur ridiculus
          mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus
          mollis orci, sed rhoncus sapien nunc eget odio. Lorem ipsum dolor sit
          amet
        </Text>
        <Text size={22} weight="regular" style={{paddingTop: heightPixel(10)}}>
          Get more responses:
        </Text>
        <Text style={styles.Res}>Show you are Real</Text>
        <Button
          text="Verify Now"
          style={{
            width: widthPixel(343),
            height: heightPixel(56),
          }}
          onPress={() => {}}
        />
      </View>
    </AppWrapper>
  );
};
export default VerifyYourProfile;
