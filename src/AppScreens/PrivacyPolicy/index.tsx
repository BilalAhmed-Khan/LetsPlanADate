import {Image, View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import {images} from '../../Assets/Images';
import Row from '../../Components/Row';
import {widthPixel} from '../../Utils/helpers';
import {FlatList} from 'react-native-gesture-handler';
const postalimages = [
  {
    id: 1,
    images: images.icons.deer,
  },
  {
    id: 2,
    images: images.icons.deer,
  },
  {
    id: 3,
    images: images.icons.deer,
  },
];
const PrivacyPolicy = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}} scroll>
      <View>
        <Header heading="Privacy Policy" headingSize={20} weight="semibold" />
      </View>
      <View style={styles.container}>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor. Cum sociis
          natoque penatibus et magnis dis parturient montes, nascetur ridiculus
          mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor. Cum sociis
          natoque penatibus et magnis dis parturient montes, nascetur ridiculus
          mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.para1}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
          euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan
          et viverra justo commodo. Proin sodales pulvinar tempor. Cum sociis
          natoque penatibus et magnis dis parturient montes, nascetur ridiculus
          mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus
        </Text>
        <FlatList
          data={postalimages}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => (
            <Image source={item.images} style={styles.postalimage} />
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </AppWrapper>
  );
};
export default PrivacyPolicy;
