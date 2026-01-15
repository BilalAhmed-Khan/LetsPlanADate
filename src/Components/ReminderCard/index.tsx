import {Image, TouchableOpacity, View} from 'react-native';
import Text from '../Text';
import {styles} from './styles';
import Row from '../Row';
import {images} from '../../Assets/Images';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {useState} from 'react';
import {DialogBox} from '../Popups/DialogBox';
import {useDeleteReminderMutation} from '../../Redux/Apis/User';
import Toast from 'react-native-toast-message';

type ReminderCardProps = {
  title: string;
  subtext: string;
  rdate: string;
  time: string;
  read: boolean;
  reminderId?: number;
  onDelete?: () => void;
  onPress?: () => void;
};

const ReminderCard = ({
  title,
  subtext,
  rdate,
  time,
  read,
  reminderId,
  onDelete,
  onPress,
}: ReminderCardProps) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteReminder, {isLoading: isDeleting}] = useDeleteReminderMutation();

  const handleDeleteConfirm = async () => {
    if (!reminderId) {
      Toast.show({
        text1: 'Error',
        text2: 'Reminder ID is missing',
        type: 'error',
      });
      setShowDeleteModal(false);
      return;
    }

    try {
      await deleteReminder({id: reminderId}).unwrap();
      setShowDeleteModal(false);
      Toast.show({
        text1: 'Success',
        text2: 'Reminder deleted successfully!',
        type: 'success',
      });
      onDelete?.();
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
    <TouchableOpacity 
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}>
      <Text
        family="PlusJakartaSans"
        weight="semibold"
        size={16}
        style={styles.ReminderTitle}>
        {title}
      </Text>
      <View>
        <Row
           style={{
            width: '100%',
            alignItems: 'center',
          }}>
          <Text
            family="PlusJakartaSans"
            size={14}
            weight="regular"
            style={[styles.subtext, {flex: 1}]}>
            {subtext}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginRight: widthPixel(12),
            }}>
            <TouchableOpacity 
              onPress={() => {
                setShowDeleteModal(true);
              }}
              activeOpacity={0.7}>
              <Image source={images.icons.blackminus} style={styles.icon} />
            </TouchableOpacity>
            {/* {!read && (
              <TouchableOpacity>
                <Image source={images.icons.blackbell} style={styles.icon2} />
              </TouchableOpacity>
            )}
            {read && (
              <TouchableOpacity>
                <Image source={images.icons.orangebell} style={styles.icon2} />
              </TouchableOpacity>
            )} */}
          </View>
        </Row>
      </View>
      <View
        style={{
          flexDirection: 'row',
          marginLeft: widthPixel(12),
          //   backgroundColor: 'blue',
          marginBottom: heightPixel(7),
        }}>
        <Row>
          <Image source={images.icons.calendar} style={styles.icon3} />
          <Text family="PlusJakartaSans" weight="regular" size={12}>
            {rdate}
          </Text>
        </Row>
        <Row>
          <Image source={images.icons.clock} style={styles.icon3} />
          <Text family="PlusJakartaSans" weight="regular" size={12}>
            {time}
          </Text>
        </Row>
      </View>
      
      <DialogBox
        visible={showDeleteModal}
        status="warning"
        heading="Delete Reminder"
        subheading="Do you want to delete this reminder?"
        onClose={() => setShowDeleteModal(false)}
        button={[
          {
            text: 'Yes',
            onPress: handleDeleteConfirm,
            isLoading: isDeleting,
          },
          {
            text: 'No',
            onPress: () => setShowDeleteModal(false),
            isLoading: false,
          },
        ]}
      />
    </TouchableOpacity>
  );
};
export default ReminderCard;
