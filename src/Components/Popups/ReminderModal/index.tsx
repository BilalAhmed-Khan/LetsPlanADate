import React, {FC, useState} from 'react';
import {Image, Modal, TouchableOpacity, View, Platform} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Toast from 'react-native-toast-message';
import {useTranslation} from 'react-i18next';
import {images} from '../../../Assets/Images';
import {heightPixel, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';
import Text from '../../Text';
import InputField from '../../InputField';
import Button from '../../Button';
import {styles} from './styles';
import DatePicker from 'react-native-date-picker';

const ReminderModal: FC<{
  visible: boolean;
  onClose: () => void;
  onSave: (data: {
    title: string;
    description: string;
    date: string;
    time: string;
  }) => void;
  isLoading?: boolean;
}> = ({visible, onClose, onSave, isLoading = false}) => {
  const { t } = useTranslation('common');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerMode, setPickerMode] = useState<'date' | 'time'>('date');
  const [pickerValue, setPickerValue] = useState(new Date());
  const [minimumDate, setMinimumDate] = useState(new Date());

  // Get today's date at midnight for date comparison
  const getTodayAtMidnight = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  };

  const handleDatePick = () => {
    setPickerMode('date');
    const today = getTodayAtMidnight();
    setMinimumDate(today);
    // If date is already selected and it's valid, use it; otherwise use today
    const initialDate = date ? new Date(date) : new Date();
    // Ensure initial date is not in the past
    const validDate = initialDate < today ? new Date() : initialDate;
    setPickerValue(validDate);
    setPickerOpen(true);
  };
  
  const handleTimePick = () => {
    setPickerMode('time');
    const now = new Date();
    const today = getTodayAtMidnight();
    
    // If date is selected, check if it's today
    if (date) {
      const selectedDate = new Date(date);
      selectedDate.setHours(0, 0, 0, 0);
      
      // If selected date is today, minimum time should be current time
      if (selectedDate.getTime() === today.getTime()) {
        setMinimumDate(now);
        // If time is already selected and it's in the past, use current time + 1 minute
        if (time) {
          const [hours, minutes] = time.split(':').map(Number);
          const selectedTime = new Date();
          selectedTime.setHours(hours, minutes, 0, 0);
          setPickerValue(selectedTime < now ? new Date(now.getTime() + 60000) : selectedTime);
        } else {
          // Set to current time + 1 minute to ensure it's in the future
          setPickerValue(new Date(now.getTime() + 60000));
        }
      } else {
        // Future date, allow any time
        setMinimumDate(today);
        if (time) {
          const [hours, minutes] = time.split(':').map(Number);
          const timeDate = new Date(selectedDate);
          timeDate.setHours(hours, minutes, 0, 0);
          setPickerValue(timeDate);
        } else {
          setPickerValue(new Date());
        }
      }
    } else {
      // No date selected, require future time (current time + 1 minute)
      setMinimumDate(now);
      setPickerValue(new Date(now.getTime() + 60000));
    }
    setPickerOpen(true);
  };

  const handlePickerConfirm = (selected: Date) => {
    setPickerOpen(false);
    const now = new Date();
    const today = getTodayAtMidnight();
    
    if (pickerMode === 'date') {
      const selectedDate = new Date(selected);
      selectedDate.setHours(0, 0, 0, 0);
      
      // Ensure selected date is not in the past
      if (selectedDate < today) {
        Toast.show({
          text1: t('reminders.modal.invalidDate'),
          text2: t('reminders.modal.invalidDateMessage'),
          type: 'error',
        });
        return;
      }
      
      // Format as YYYY-MM-DD for API
      const formatted = `${selected.getFullYear()}-${(selected.getMonth() + 1).toString().padStart(2, '0')}-${selected.getDate().toString().padStart(2, '0')}`;
      setDate(formatted);
      
      // If the selected date is today and time is already set, validate the time
      if (selectedDate.getTime() === today.getTime() && time) {
        const [hours, minutes] = time.split(':').map(Number);
        const selectedDateTime = new Date(selected);
        selectedDateTime.setHours(hours, minutes, 0, 0);
        
        if (selectedDateTime <= now) {
          // Clear time if it's in the past for today's date
          setTime('');
          Toast.show({
            text1: t('reminders.modal.invalidTime'),
            text2: t('reminders.modal.invalidTimeToday'),
            type: 'error',
          });
        }
      }
    } else {
      // Time picker
      const selectedDateTime = new Date(selected);
      
      // If date is selected, check if it's today
      if (date) {
        const selectedDate = new Date(date);
        selectedDate.setHours(0, 0, 0, 0);
        
        if (selectedDate.getTime() === today.getTime()) {
          // Date is today, ensure time is in the future
          if (selectedDateTime <= now) {
            Toast.show({
              text1: t('reminders.modal.invalidTime'),
              text2: t('reminders.modal.invalidTimeFuture'),
              type: 'error',
            });
            return;
          }
        }
      } else {
        // No date selected, ensure time is in the future
        if (selectedDateTime <= now) {
          Toast.show({
            text1: t('reminders.modal.invalidTime'),
            text2: t('reminders.modal.invalidTimeFuture'),
            type: 'error',
          });
          return;
        }
      }
      
      // Format as HH:MM for API
      const formatted = `${selected.getHours().toString().padStart(2, '0')}:${selected.getMinutes().toString().padStart(2, '0')}`;
      setTime(formatted);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave({title, description, date, time});
      // Close modal immediately to show midscreen loader
      onClose();
      // Reset form fields
      setTitle('');
      setDescription('');
      setDate('');
      setTime('');
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <View style={styles.dialogContainer}>
          <KeyboardAwareScrollView
            enableOnAndroid={true}
            enableAutomaticScroll={true}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{flexGrow: 1}}>
            <View style={styles.headerRow}>
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: widthPixel(20),
                }}>
                <Text
                  size={24}
                  weight="regular"
                  family="JosefinSans"
                  style={styles.title}>
                  {t('reminders.modal.title')}
                </Text>
              </View>
              <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
                <Image
                  source={images.icons.cross}
                  style={{
                    width: widthPixel(15),
                    height: heightPixel(15),
                    resizeMode: 'contain',
                  }}
                />
              </TouchableOpacity>
            </View>

            <Text
              size={14}
              weight="bold"
              family="JosefinSans"
              style={styles.label}>
              {t('reminders.modal.fieldTitle')}
            </Text>
            <InputField
              placeholder={t('reminders.modal.placeholderTitle')}
              value={title}
              onChangeText={setTitle}
              containerStyle={styles.inputContainer}
              style={styles.inputText}
              returnKeyType="done"
            />

            <Text
              size={14}
              weight="bold"
              family="JosefinSans"
              style={styles.label}>
              {t('reminders.modal.fieldDescription')}
            </Text>
            <InputField
              placeholder={t('reminders.modal.placeholderDescription')}
              value={description}
              onChangeText={setDescription}
              containerStyle={styles.inputContainer}
              style={styles.inputText}
              returnKeyType="done"
            />

            <TouchableOpacity onPress={handleDatePick} activeOpacity={0.8} style={{width: '100%'}}>
              <InputField
                label={t('reminders.modal.selectDate')}
                placeholder={t('reminders.modal.placeholderDate')}
                value={date}
                onChangeText={() => {}}
                containerStyle={styles.inputContainer}
                style={styles.inputText}
                returnKeyType="done"
                editable={false}
                rightIcon={images.icons.bcalander}
                rightIconStyle={{tintColor:'#242E49'}}
                onPressRightIcon={handleDatePick}
              />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={handleTimePick} activeOpacity={0.8} style={{width: '100%'}}>
              <InputField
                label={t('reminders.modal.selectTime')}
                placeholder={t('reminders.modal.placeholderTime')}
                value={time}
                onChangeText={() => {}}
                containerStyle={styles.inputContainer}
                style={styles.inputText}
                returnKeyType="done"
                editable={false}
                rightIcon={images.icons.bclock}
                rightIconStyle={{tintColor:'#242E49'}}
                onPressRightIcon={handleTimePick}
              />
            </TouchableOpacity>

            <Button
              text={isLoading ? t('reminders.modal.saving') : t('reminders.modal.save')}
              onPress={handleSave}
              size={18}
              weight="bold"
              style={{
                width: widthPixel(140),
                alignSelf: 'center',
                marginTop: heightPixel(10),
                borderRadius: heightPixel(44 / 2),
              }}
              rightIcon
              disabled={isLoading}
            />
          </KeyboardAwareScrollView>
        </View>
        <DatePicker
          modal
          open={pickerOpen}
          date={pickerValue}
          mode={pickerMode}
          minimumDate={minimumDate}
          onConfirm={handlePickerConfirm}
          onCancel={() => setPickerOpen(false)}
        />
      </View>
    </Modal>
  );
};

export default ReminderModal;
