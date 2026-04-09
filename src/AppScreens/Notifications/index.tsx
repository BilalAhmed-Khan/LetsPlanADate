import React, { useMemo, useState } from 'react';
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

type ApiNotificationItem = {
  id: string;
  title?: string;
  message?: string;
  read_at?: string | null;
  created_at?: string;
};

type NotificationItem = {
  id: string;
  desc: string;
  date: string;
  time: string;
  isRead: boolean;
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

  const { data, isLoading } = useGetNotificationsQuery({
    page: { page: 1 },
    type: selectedType,
  });

  const onItemSelect = (item: { id: string | number; title: string; style: object }) => {
    const type = FILTER_TYPES[Number(item.id)] ?? 'all';
    setSelectedType(type);
  };

  const apiItems: ApiNotificationItem[] = useMemo(() => {
    // Try common shapes: {data: []} or {data: {data: []}} or []
    const root = (data as any) ?? {};
    if (Array.isArray(root)) return root;
    if (Array.isArray(root.data)) return root.data;
    if (root.data && Array.isArray(root.data.data)) return root.data.data;
    return [];
  }, [data]);

  const notifications: NotificationItem[] = useMemo(() => {
    return apiItems.map(n => {
      const createdAt = n.created_at ? new Date(n.created_at) : null;
      const hasValidDate = createdAt && !Number.isNaN(createdAt.getTime());
      return {
        id: String(n.id),
        desc: n.message ?? n.title ?? '',
        date: hasValidDate ? createdAt.toLocaleDateString() : '',
        time: hasValidDate
          ? createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          : '',
        isRead: Boolean(n.read_at),
      };
    });
  }, [apiItems]);

  const [localReadOverrides, setLocalReadOverrides] = useState<Record<string, boolean>>({});

  const toggleReadStatus = (id: string) => {
    setLocalReadOverrides(prev => ({
      ...prev,
      [id]: !(prev[id] ?? notifications.find(item => item.id === id)?.isRead ?? false),
    }));
  };

  const markAllAsRead = () => {
    const allAsRead: Record<string, boolean> = {};
    notifications.forEach(item => {
      allAsRead[item.id] = true;
    });
    setLocalReadOverrides(prev => ({ ...prev, ...allAsRead }));
  };

  const renderNotification = ({ item }: { item: NotificationItem }) => (
    <NotificationCard
      desc={item.desc}
      date={item.date}
      time={item.time}
      isRead={localReadOverrides[item.id] ?? item.isRead}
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
        <TouchableOpacity
          style={{ alignSelf: 'flex-end', bottom: heightPixel(10) }}
          onPress={markAllAsRead}>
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
