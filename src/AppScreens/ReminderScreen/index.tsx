import {Image, View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import {images} from '../../Assets/Images';
import {styles} from './styles';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import ReminderCard from '../../Components/ReminderCard';
import {FlatList} from 'react-native-gesture-handler';

const ReminderScreen = () => {
  const Reminders = [
    {
      id: 1,
      title: 'Reminder Title',
      subtext: 'Lorem ipsum dolor sit amet',
      rdate: '12/12/2023',
      time: '10:00 AM',
      read: false,
    },
    {
      id: 2,
      title: 'Reminder Title',
      subtext: 'Lorem ipsum dolor sit amet',
      rdate: '11/12/2023',
      time: '10:00 AM',
      read: true,
    },
    {
      id: 3,
      title: 'Reminder Title',
      subtext: 'Lorem ipsum dolor sit amet',
      rdate: '10/12/2023',
      time: '12:00 PM',
      read: true,
    },
    {
      id: 4,
      title: 'Reminder Title',
      subtext: 'Lorem ipsum dolor sit amet',
      rdate: '12/12/2023',
      time: '1:00 AM',
      read: false,
    },
  ];

  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '15%'}}>
      {/* <Image source={images.icons.back} style={styles.back} /> */}
      <View>
        <Header
          heading="Reminders"
          family="JosefinSans"
          weight="semibold"
          headingSize={20}
        />
      </View>
      <View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: '88%',
          }}>
          <Text size={21} style={{width: '60%', marginLeft: widthPixel(13)}}>
            Upcoming Reminders
          </Text>
          <Button
            text="Create New Reminder"
            rightIcon
            style={{
              width: widthPixel(160),
              height: heightPixel(44),
            }}
            onPress={() => {}}
          />
        </View>
      </View>

      <FlatList
        data={Reminders}
        renderItem={({item}) => (
          <ReminderCard
            title={item.title}
            subtext={item.subtext}
            rdate={item.rdate}
            time={item.time}
            read={item.read}
          />
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </AppWrapper>
  );
};
export default ReminderScreen;
