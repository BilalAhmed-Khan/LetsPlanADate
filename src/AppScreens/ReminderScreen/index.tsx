import { Image, View, ActivityIndicator, Modal, RefreshControl, FlatList, Platform, PermissionsAndroid } from 'react-native';
import { useRoute } from '@react-navigation/native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import { images } from '../../Assets/Images';
import { styles } from './styles';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import ReminderCard from '../../Components/ReminderCard';
import React, { useState, useEffect } from 'react';
import ReminderModal from '../../Components/Popups/ReminderModal';
import ReminderDetailsModal from '../../Components/Popups/ReminderDetailsModal';
import { 
  useCreateReminderMutation, 
  useGetRemindersQuery
} from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';
import { colors } from '../../Utils/color';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { useTranslation } from 'react-i18next';
import notifee, { AndroidImportance, TimestampTrigger, TriggerType } from '@notifee/react-native';

const ReminderScreen = () => {
  const { t } = useTranslation('common');
  const route = useRoute();
  const [modalVisible, setModalVisible] = useState(false);
  const [successModalVisible, setSuccessModalVisible] = useState(false);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [selectedReminderId, setSelectedReminderId] = useState<number | null>(null);
  
  // Get chat_id from route params, default to 1 if not provided
  const chatId = (route.params as any)?.chat_id || 1;
  
  // API hooks
  const { data: remindersData, isLoading, isFetching, refetch } = useGetRemindersQuery({ chat_id: chatId });
  const [createReminder, { isLoading: isCreating }] = useCreateReminderMutation();

  const ensureNotificationPermission = async () => {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
      return result === PermissionsAndroid.RESULTS.GRANTED;
    }

    const settings = await notifee.requestPermission();
    return settings.authorizationStatus >= 1;
  };

  const scheduleReminderNotification = async (data: { title: string; description: string; date: string; time: string }, reminderId?: number) => {
    const [year, month, day] = data.date.split('-').map(Number);
    const [hours, minutes] = data.time.split(':').map(Number);
    const triggerDate = new Date(year, month - 1, day, hours, minutes, 0, 0);

    if (Number.isNaN(triggerDate.getTime()) || triggerDate.getTime() <= Date.now()) {
      return;
    }

    const hasPermission = await ensureNotificationPermission();
    if (!hasPermission) {
      throw new Error('Notification permission denied');
    }

    let channelId = 'default';
    if (Platform.OS === 'android') {
      channelId = await notifee.createChannel({
        id: 'reminders',
        name: 'Reminders',
        importance: AndroidImportance.HIGH,
      });
    }

    const trigger: TimestampTrigger = {
      type: TriggerType.TIMESTAMP,
      timestamp: triggerDate.getTime(),
      alarmManager: {
        allowWhileIdle: true,
      },
    };

    await notifee.createTriggerNotification(
      {
        id: `reminder-${reminderId ?? triggerDate.getTime()}`,
        title: data.title || t('reminders.upcomingDates'),
        body: data.description || t('reminders.createdSuccess'),
        android: {
          channelId,
          pressAction: {
            id: 'default',
          },
        },
      },
      trigger,
    );
  };

  const handleAddReminder = async (data: { title: string; description: string; date: string; time: string }) => {
    try {
      const createdReminder = await createReminder({
        title: data.title,
        description: data.description,
        reminder_date: data.date,
        reminder_time: data.time,
        chat_id: chatId,
      }).unwrap();

      const createdReminderId = createdReminder?.data?.id ?? createdReminder?.id;
      try {
        await scheduleReminderNotification(data, createdReminderId);
      } catch (scheduleError) {
        console.error('Failed to schedule local reminder notification:', scheduleError);
        Toast.show({
          text1: t('reminders.error'),
          text2: 'Reminder saved, but local notification could not be scheduled.',
          type: 'error',
        });
      }
      
      // Show success modal
      setSuccessModalVisible(true);
      // getReminders is automatically refetched via invalidatesTags on createReminder
    } catch (error) {
      console.error('Failed to create reminder:', error);
      Toast.show({
        text1: t('reminders.error'),
        text2: t('reminders.createFailed'),
        type: 'error',
      });
    }
  };

  const handleRefresh = () => {
    refetch();
  };

  return (
    <AppWrapper scroll={false} contentContainerStyle={{ paddingTop: '2%' }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          width: "100%",
          justifyContent: "space-between",
        }}>
        <Text size={21} style={{ width: '40%', marginLeft: widthPixel(13) }}>
          {t('reminders.upcomingDates')}
        </Text>
        <View style={{ width: "60%", justifyContent: "flex-end"}}>
          <Button
            text={t('reminders.createNewReminder')}
            rightIcon={false}
            style={{
              width: "80%",
              height: heightPixel(44),
            }}
            onPress={() => setModalVisible(true)}
            size={10}
          />
        </View>
      </View>

      {isLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>{t('reminders.loadingReminders')}</Text>
        </View>
      ) : (
        <FlatList
          data={remindersData?.data || []}
          style={{ flex: 1, width: '100%' }}
          refreshControl={
            <RefreshControl
              refreshing={isFetching && !isLoading}
              onRefresh={handleRefresh}
            />
          }
          renderItem={({ item }) => (
            <ReminderCard
              title={item.title}
              subtext={item.description}
              rdate={item.reminder_date}
              time={item.reminder_time}
              read={item.is_read || false}
              reminderId={item.id}
              onPress={() => {
                setSelectedReminderId(item.id);
                setDetailsModalVisible(true);
              }}
              onDelete={() => {
                // This callback is called after successful deletion
                // Refetch reminders to update the list
                refetch();
              }}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 }}>
              <Text>{t('reminders.emptyMessage')}</Text>
            </View>
          }
        />
      )}
      <ReminderModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleAddReminder}
        isLoading={isCreating}
      />
      
      {/* Success Modal */}
      <DialogBox
        visible={successModalVisible}
        onClose={() => setSuccessModalVisible(false)}
        heading={t('reminders.successful')}
        subheading={t('reminders.createdSuccess')}
        status="correct"
        button={[
          {
            text: t('reminders.ok'),
            onPress: () => setSuccessModalVisible(false),
            isLoading: false,
          },
        ]}
      />
      
      {/* Reminder Details Modal */}
      <ReminderDetailsModal
        visible={detailsModalVisible}
        onClose={() => {
          setDetailsModalVisible(false);
          setSelectedReminderId(null);
        }}
        reminderId={selectedReminderId}
      />
      
      {/* Midscreen Loader */}
      <Modal
        visible={isCreating}
        transparent
        animationType="fade"
        statusBarTranslucent>
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={{
            backgroundColor: 'white',
            borderRadius: widthPixel(10),
            padding: widthPixel(30),
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: widthPixel(200),
            minHeight: heightPixel(120),
          }}>
            <ActivityIndicator size="large" color={colors.orange} />
            <Text 
              family="PlusJakartaSans" 
              size={16} 
              weight="medium"
              style={{ 
                marginTop: heightPixel(15),
                textAlign: 'center',
                color: colors.darkBlack
              }}>
              {t('reminders.creatingReminder')}
            </Text>
          </View>
        </View>
      </Modal>
    </AppWrapper >
  );
};
export default ReminderScreen;
