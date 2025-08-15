import { Image, View } from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import { images } from '../../Assets/Images';
import { styles } from './styles';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import ReminderCard from '../../Components/ReminderCard';
import { FlatList } from 'react-native-gesture-handler';
import React, { useState } from 'react';
import ReminderModal from '../../Components/Popups/ReminderModal';

const ReminderScreen = () => {
  const [reminders, setReminders] = useState([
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
  ]);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddReminder = (data: { title: string; description: string; date: string; time: string }) => {
    setReminders(prev => [
      ...prev,
      {
        id: prev.length + 1,
        title: data.title,
        subtext: data.description,
        rdate: data.date,
        time: data.time,
        read: false,
      },
    ]);
    setModalVisible(false);
  };

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          width: "100%",
          justifyContent: "space-between",
        }}>
        <Text size={21} style={{ width: '40%', marginLeft: widthPixel(13) }}>
          Upcoming Reminders
        </Text>
        <View style={{ width: "60%", justifyContent: "flex-end"}}>
          <Button
            text="Create New Reminder"
            rightIcon={null}
            style={{
              width: "80%",
              height: heightPixel(44),
            }}
            onPress={() => setModalVisible(true)}
            size={10}
          />
        </View>
      </View>

      <FlatList
        data={reminders}
        renderItem={({ item }) => (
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
      <ReminderModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleAddReminder}
      />
    </AppWrapper >
  );
};
export default ReminderScreen;
