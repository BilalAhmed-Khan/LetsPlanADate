import React, { useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import Dropdown from '../../Components/DropDown';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { styles } from './styles';
import NotificationCard from '../../Components/NotificationCard';

type DropdownItem = {
  id: string | number;
  title: string;
  style: object;
};

const dropdownItems: DropdownItem[] = [
  { id: 1, title: 'All', style: {} },
  { id: 2, title: 'Read', style: {} },
  { id: 3, title: 'Unread', style: {} },
];

const Notifications = () => {
  const [selectedItem, setSelectedItem] = useState<DropdownItem | null>(
    dropdownItems[0],
  );
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      desc: 'Get notifications for winding down, reflecting, and prepping for tomorrow.',
      date: '2024-06-01',
      time: '10:00 AM',
      isRead: false,
    },
    {
      id: '2',
      desc: 'Get notifications for winding down, reflecting, and prepping for tomorrow.',
      date: '2024-06-02',
      time: '11:00 AM',
      isRead: true,
    },
  ]);

  const toggleReadStatus = (id: string) => {
    setNotifications(prev =>
      prev.map(item =>
        item.id === id ? { ...item, isRead: !item.isRead } : item,
      ),
    );
  };

  const renderNotification = ({ item }: { item: any }) => (
    <NotificationCard
      desc={item.desc}
      date={item.date}
      time={item.time}
      isRead={item.isRead}
      onToggleRead={() => toggleReadStatus(item.id)}
    />
  );

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: 0 }} scroll>


      <Row
        style={{
          marginBottom: 20,
        }}>
        <View style={{ flex: 1 }}>
          <Text size={14} weight="medium" style={{ marginBottom: 0 }}>
            Showing
          </Text>
          <Dropdown
            items={dropdownItems}
            selectedItem={selectedItem}
            onItemSelect={item => setSelectedItem(item)}
            placeholder="All"
            style={{
              width: widthPixel(126),
              height: heightPixel(40),
              justifyContent: 'center',
              paddingHorizontal: widthPixel(15),
              right: 70,
            }}
          />
        </View>
        <TouchableOpacity style={{ alignSelf: 'flex-end', bottom: heightPixel(10) }}>
          <Text style={styles.mark}>Mark All as Read</Text>
        </TouchableOpacity>
      </Row>

      <View style={styles.container}>
        <FlatList
          data={notifications}
          keyExtractor={item => item.id}
          renderItem={renderNotification}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </AppWrapper>
  );
};

export default Notifications;
