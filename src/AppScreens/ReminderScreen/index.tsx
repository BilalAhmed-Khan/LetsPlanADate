import { Image, View, ActivityIndicator, Modal } from 'react-native';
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
import React, { useState, useEffect } from 'react';
import ReminderModal from '../../Components/Popups/ReminderModal';
import { 
  useCreateReminderMutation, 
  useGetRemindersQuery,
  useDeleteReminderMutation 
} from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';
import { colors } from '../../Utils/color';

const ReminderScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  
  // API hooks
  const { data: remindersData, isLoading, refetch } = useGetRemindersQuery();
  const [createReminder, { isLoading: isCreating }] = useCreateReminderMutation();
  const [deleteReminder] = useDeleteReminderMutation();

  const handleAddReminder = async (data: { title: string; description: string; date: string; time: string }) => {
    try {
      await createReminder({
        title: data.title,
        description: data.description,
        reminder_date: data.date,
        reminder_time: data.time,
      }).unwrap();
      
      Toast.show({
        text1: 'Success',
        text2: 'Reminder created successfully!',
        type: 'success',
      });
      
      refetch(); // Refresh the reminders list
    } catch (error) {
      console.error('Failed to create reminder:', error);
      Toast.show({
        text1: 'Error',
        text2: 'Failed to create reminder. Please try again.',
        type: 'error',
      });
    }
  };

  const handleDeleteReminder = async (id: number) => {
    try {
      await deleteReminder({ id }).unwrap();
      
      Toast.show({
        text1: 'Success',
        text2: 'Reminder deleted successfully!',
        type: 'success',
      });
      
      refetch(); // Refresh the reminders list
    } catch (error) {
      console.error('Failed to delete reminder:', error);
      Toast.show({
        text1: 'Error',
        text2: 'Failed to delete reminder. Please try again.',
        type: 'error',
      });
    }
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
          <Text>Loading reminders...</Text>
        </View>
      ) : (
        <FlatList
          data={remindersData?.data || []}
          renderItem={({ item }) => (
            <ReminderCard
              title={item.title}
              subtext={item.description}
              rdate={item.reminder_date}
              time={item.reminder_time}
              read={item.is_read || false}
              onDelete={() => {}}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 }}>
              <Text>No reminders found. Create your first reminder!</Text>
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
              Creating Reminder...
            </Text>
          </View>
        </View>
      </Modal>
    </AppWrapper >
  );
};
export default ReminderScreen;
