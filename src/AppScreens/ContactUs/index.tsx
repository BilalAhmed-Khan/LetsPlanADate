import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import {widthPixel} from '../../Utils/helpers';

const ContactUs = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}} scroll>
      <View>
        <Header heading="Terms Of Use" headingSize={20} weight="semibold" />
      </View>
      <View style={styles.container}>
        <Text size={14} family="PlusJakartaSans" style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor. Cum sociis
          natoque penatibus et magnis dis parturient montes, nascetur ridiculus
          mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus
          mollis orci, sed rhoncus sapien nunc eget odio. Lorem ipsum dolor sit
          amet consectetur adipiscing elit. Aenean euismod bibendum laoreet.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor.
        </Text>
        <Text size={14} family="PlusJakartaSans" style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor. Cum sociis
          natoque penatibus et magnis dis parturient montes
        </Text>
        <Row style={{width: '100%'}} align="center" justify="center">
          <View style={styles.line1}></View>
          <Text style={{alignSelf: 'center', margin: widthPixel(7)}}>
            Follow Us Here
          </Text>
          <View style={styles.line2}></View>
        </Row>
      </View>
    </AppWrapper>
  );
};
export default ContactUs;
