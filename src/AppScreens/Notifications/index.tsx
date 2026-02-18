import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, TouchableOpacity, View } from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import Dropdown from '../../Components/DropDown';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { styles } from './styles';
import NotificationCard from '../../Components/NotificationCard';
import { useGetNotificationsQuery } from '../../Redux/Apis/User';
import { useNavigation } from '@react-navigation/native';
import { Image } from 'react-native';
import { images } from '../../Assets/Images';
import { useTranslation } from 'react-i18next';

const FILTER_TYPES: Record<number, string> = { 1: 'all', 2: 'read', 3: 'unread' };

type NotificationFilterItem = {
  id: string | number;
  title: string;
  type: string;
  style: object;
};

const Notifications = () => {
  const { t } = useTranslation('common');
  const navigation = useNavigation();

  const dropdownItems: NotificationFilterItem[] = useMemo(
    () => [
      { id: 1, title: t('notifications.all'), type: 'all', style: {} },
      { id: 2, title: t('notifications.read'), type: 'read', style: {} },
      { id: 3, title: t('notifications.unread'), type: 'unread', style: {} },
    ],
    [t],
  );

  const [selectedType, setSelectedType] = useState<string>('all');
  const selectedItem =
    dropdownItems.find(item => item.type === selectedType) ?? dropdownItems[0];

  const { data, isLoading, refetch } = useGetNotificationsQuery({
    page: { page: 1 },
    type: selectedType,
  });

  const onItemSelect = (item: { id: string | number; title: string; style: object }) => {
    const type = FILTER_TYPES[Number(item.id)] ?? 'all';
    setSelectedType(type);
    refetch();
  };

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
    <AppWrapper contentContainerStyle={{ paddingTop: 50 }} scroll>


      <Row
        style={{
          marginBottom: 20,
        }}>
        <View style={{ flex: 1 }}>
          <Row style={{ alignItems: 'center', marginBottom: -5 }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image source={images.icons.back2} style={{ width: 20, height: 20 }} />
            </TouchableOpacity>
            <Text size={14} weight="medium" style={{ marginBottom: 0, marginLeft: 10 }}>
              {t('notifications.title')}
            </Text>
          </Row>
          <Dropdown
            items={dropdownItems}
            selectedItem={selectedItem}
            onItemSelect={onItemSelect}
            placeholder={t('notifications.all')}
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
          <Text style={styles.mark}>{t('notifications.markAllAsRead')}</Text>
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
                {t('notifications.noNotifications')}
              </Text>
            )}
          />
        )}
      </View>
    </AppWrapper>
  );
};

export default Notifications;
