import React from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import Text from '../Text';
import {styles} from './styles';
import {images} from '../../Assets/Images'; // Make sure icons exist here

type NotificationCardProps = {
  desc: string;
  date: string;
  time: string;
  onMarkUnread: () => void;
};

const NotificationCard: React.FC<NotificationCardProps> = ({
  desc,
  date,
  time,
  onMarkUnread,
}) => {
  return (
    <View style={styles.container}>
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
            style={[styles.icon, {marginLeft: 10}]}
          />
          <Text size={10} style={styles.footerText}>
            {time}
          </Text>
        </View>

        <TouchableOpacity onPress={onMarkUnread}>
          <TouchableOpacity>
            <Text size={12} style={styles.mark}>
              mark as all read
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NotificationCard;
