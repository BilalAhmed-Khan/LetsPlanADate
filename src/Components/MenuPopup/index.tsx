import React from 'react';
import {Modal, View, TouchableOpacity, ScrollView} from 'react-native';
import styles from './styles';
import Text from '../Text';

const options = [
  'Report user',
  'Play game',
  'Un match',
  'Greeting cards',
  'Block',
  'Reminders',
  'Send request for the private content',
  'Add/Remove private content access',
  'Watch together',
];

interface OptionsMenuProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (option: string) => void;
}

const OptionsMenu: React.FC<OptionsMenuProps> = ({
  visible,
  onClose,
  onSelect,
}) => (
  <Modal
    transparent
    visible={visible}
    animationType="fade"
    onRequestClose={onClose}
  >
    <TouchableOpacity
      style={styles.overlay}
      activeOpacity={1}
      onPress={onClose}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {}}
        style={{alignSelf: 'flex-end'}}
      >
        <View style={styles.menu}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={option}
                onPress={() => onSelect(option)}
                style={[
                  styles.item,
                  {borderBottomWidth: index < options?.length - 1 ? 1.5 : 0},
                ]}
              >
                <Text
                  style={styles.text}
                  family="PlusJakartaSans"
                  size={11}
                  weight="semibold"
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </TouchableOpacity>
    </TouchableOpacity>
  </Modal>
);



export default OptionsMenu; 