import React from 'react';
import { View, FlatList, Image, TouchableOpacity } from 'react-native';
import styles from './styles';
import Text from '../Text';

interface ChatItem {
  id: string;
  avatar: any;
  name: string;
  time: string;
  message: string;
  unreadCount?: number;
  user_id?: number | string;
}

interface ChatListProps {
  data: ChatItem[];
  onPressChat?: (item: ChatItem) => void;
}

const ChatListComponent: React.FC<ChatListProps> = ({
  data = [],
  onPressChat,
}) => {
  const renderItem = ({ item }: { item: ChatItem }) => (
    <TouchableOpacity onPress={() => onPressChat?.(item)}>
      <View style={styles.chatItem}>
        <Image source={item.avatar} style={styles.avatar} />
        <View style={styles.chatInfo}>
          <View style={styles.header}>
            <Text
              family="PlusJakartaSans"
              weight="semibold"
              size={16}>
              {item.name}
            </Text>
            <Text
              family="PlusJakartaSans"
              size={10}
              weight="semibold"
              style={styles.time}>
              {item.time}
            </Text>
          </View>
          <View style={styles.footer}>
            <Text
              family="PlusJakartaSans"
              weight="semibold"
              size={14}
              style={styles.message}
              lines={1}>
              {(() => {
                const raw =
                  typeof item.message === 'string'
                    ? item.message
                    : item.message != null &&
                        (typeof item.message === 'number' ||
                          typeof item.message === 'boolean')
                      ? String(item.message)
                      : '';
                const single = raw.replace(/\r?\n/g, ' ').trim();
                const limit = 60;
                return single.length > limit ? single.slice(0, limit) + '...' : single;
              })()}
            </Text>
            {(item.unreadCount ?? 0) > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText} size={10} family='PlusJakartaSans' weight='semibold'>{item.unreadCount}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      extraData={data}
    />
  );
};

export default ChatListComponent;
