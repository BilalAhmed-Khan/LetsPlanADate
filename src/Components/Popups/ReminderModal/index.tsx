import React, {FC, useState} from 'react';
import {Image, Modal, TouchableOpacity, View, Platform} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {images} from '../../../Assets/Images';
import {heightPixel, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';
import Text from '../../Text';
import InputField from '../../InputField';
import Button from '../../Button';
import {styles} from './styles';
// import DatePicker from 'react-native-date-picker';

const ReminderModal: FC<{
  visible: boolean;
  onClose: () => void;
  onSave: (data: {
    title: string;
    description: string;
    date: string;
    time: string;
  }) => void;
}> = ({visible, onClose, onSave}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerMode, setPickerMode] = useState<'date' | 'time'>('date');
  const [pickerValue, setPickerValue] = useState(new Date());

  const handleDatePick = () => {
    setPickerMode('date');
    setPickerValue(date ? new Date(date) : new Date());
    setPickerOpen(true);
  };
  const handleTimePick = () => {
    setPickerMode('time');
    setPickerValue(new Date());
    setPickerOpen(true);
  };

  // const handlePickerConfirm = (selected: Date) => {
  //   setPickerOpen(false);
  //   if (pickerMode === 'date') {
  //     const d = selected;
  //     const formatted = `${d.getMonth() + 1}`.padStart(2, '0') + '/' + `${d.getDate()}`.padStart(2, '0') + '/' + d.getFullYear();
  //     setDate(formatted);
  //   } else {
  //     let hours = selected.getHours();
  //     let minutes = selected.getMinutes();
  //     let ampm = hours >= 12 ? 'PM' : 'AM';
  //     hours = hours % 12;
  //     hours = hours ? hours : 12;
  //     const formatted = `${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  //     setTime(formatted);
  //   }
  // };

  const handleSave = () => {
    if (onSave) {
      onSave({title, description, date, time});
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
                Create New Reminder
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
            Title
          </Text>
          <InputField
            placeholder="Enter title"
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
            Description
          </Text>
          <InputField
            placeholder="Enter description"
            value={description}
            onChangeText={setDescription}
            containerStyle={styles.inputContainer}
            style={styles.inputText}
            returnKeyType="done"
          />

          {/* <TouchableOpacity onPress={handleDatePick} activeOpacity={0.8}> */}
            <InputField
              label="Select Date"
              placeholder="mm/dd/yyyy"
              value={date}
              onChangeText={() => {}}
              containerStyle={styles.inputContainer}
              style={styles.inputText}
              returnKeyType="done"
              // editable={false}
              rightIcon={images.icons.bcalander}
              rightIconStyle={{tintColor:'#242E49'}}
            />
          {/* </TouchableOpacity> */}
          
          {/* <TouchableOpacity onPress={handleTimePick} activeOpacity={0.8}> */}
            <InputField
              label="Select Time"
              placeholder="hh:mm"
              value={time}
              onChangeText={() => {}}
              containerStyle={styles.inputContainer}
              style={styles.inputText}
              returnKeyType="done"
              // editable={false}
              rightIcon={images.icons.bclock}
              rightIconStyle={{tintColor:'#242E49'}}
            />
          {/* </TouchableOpacity> */}

          <Button
            text="Save"
            onPress={handleSave}
            size={18}
            weight="bold"
            style={{
              width: widthPixel(140),
              alignSelf: 'center',
              marginTop: heightPixel(44),
              borderRadius: heightPixel(44 / 2),
            }}
            rightIcon
          />
        </View>
        {/* <DatePicker
          modal
          open={pickerOpen}
          date={pickerValue}
          mode={pickerMode}
          onConfirm={handlePickerConfirm}
          onCancel={() => setPickerOpen(false)}
        /> */}
      </View>
    </Modal>
  );
};

export default ReminderModal;
