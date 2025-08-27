import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import Text from '../Text';
import { styles } from './styles';
import { images } from '../../Assets/Images';

type NotificationCardProps = {
  desc: string;
  date: string;
  time: string;
  isRead: boolean;
  onToggleRead: () => void;
};

const NotificationCard: React.FC<NotificationCardProps> = ({
  desc,
  date,
  time,
  isRead,
  onToggleRead,
}) => {
  return (
    <View style={[styles.container, !isRead && { backgroundColor: '#C3E8FF', borderColor: '#1B9EF6', borderWidth: 1 }]}>
      <Text family="PlusJakartaSans" size={12} style={styles.description}>
        {desc}
      </Text>

      <View style={styles.footerRow}>
        <View style={styles.timeRow}>
          <Image source={images.icons.calendar} style={styles.icon} />
          <Text size={10} style={styles.footerText}>
            {date}
          </Text>
          <Image
            source={images.icons.clock}
            style={[styles.icon, { marginLeft: 10 }]}
          />
          <Text size={10} style={styles.footerText}>
            {time}
          </Text>
        </View>

        <TouchableOpacity onPress={onToggleRead}>
          <Text size={12} style={styles.mark}>
            {isRead ? 'Mark as Unread' : 'Mark as Read'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NotificationCard;
