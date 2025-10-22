import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, TouchableOpacity, View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import Dropdown from '../../Components/DropDown';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { styles } from './styles';
import NotificationCard from '../../Components/NotificationCard';
import { useGetNotificationsQuery } from '../../Redux/Apis/User';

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
  const selectedType = (selectedItem?.title || 'All').toLowerCase();

  const { data, isLoading, refetch } = useGetNotificationsQuery({
    page: { page: 1 },
    type: selectedType,
  });

  const apiItems: any[] = useMemo(() => {
    // Try common shapes: {data: []} or {data: {data: []}} or []
    const root = (data as any) ?? {};
    if (Array.isArray(root)) return root;
    if (Array.isArray(root.data)) return root.data;
    if (root.data && Array.isArray(root.data.data)) return root.data.data;
    return [];
  }, [data]);

  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    // Map API items to UI shape
    const mapped = apiItems.map((n: any) => ({
      id: String(n.id ?? n._id ?? Math.random()),
      desc: n.message ?? n.description ?? '',
      date: n.date ?? n.created_at ?? '',
      time: n.time ?? '',
      isRead: Boolean(n.is_read ?? n.read ?? false),
    }));
    setNotifications(mapped);
  }, [apiItems]);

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
            onItemSelect={item => {
              setSelectedItem(item);
              refetch();
            }}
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
        {isLoading ? (
          <ActivityIndicator />
        ) : (
          <FlatList
            data={notifications}
            keyExtractor={item => item.id}
            renderItem={renderNotification}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            ListEmptyComponent={() => (
              <Text style={{ textAlign: 'center', marginTop: heightPixel(20) }}>
                No notifications available
              </Text>
            )}
          />
        )}
      </View>
    </AppWrapper>
  );
};

export default Notifications;
