import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import AppIcons from '../../Components/AppIcons';
import {images} from '../../Assets/Images';

const TermOfUse = () => {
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
        <Row align="center" justify="center">
          <AppIcons source={images.icons.facebook} />
          <AppIcons
            source={images.icons.x}
            image={{width: widthPixel(20.5), height: heightPixel(21)}}
          />
          <AppIcons
            source={images.icons.instagram}
            image={{width: widthPixel(26), height: heightPixel(26)}}
          />
          <AppIcons
            source={images.icons.indeed}
            image={{width: widthPixel(24), height: heightPixel(24)}}
          />
        </Row>
      </View>
    </AppWrapper>
  );
};
export default TermOfUse;
