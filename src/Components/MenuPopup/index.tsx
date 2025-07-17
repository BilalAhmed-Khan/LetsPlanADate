import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import styles from './styles';

const options = [
  'Report User',
  'Play Game',
  'Un Match',
  'Greeting Card',
  'Block',
  'Reminders',
  'Watch Together',
  'Send request for the private content',
  'Add/Remove private content access',
];

interface OptionsMenuProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (option: string) => void;
}

const OptionsMenu: React.FC<OptionsMenuProps> = ({ visible, onClose, onSelect }) => (
  <Modal
    transparent
    visible={visible}
    animationType="fade"
    onRequestClose={onClose}
  >
    <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
      <View style={styles.menu}>
        <ScrollView>
          {options.map(option => (
            <TouchableOpacity key={option} onPress={() => onSelect(option)} style={styles.item}>
              <Text style={styles.text}>{option}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </TouchableOpacity>
  </Modal>
);



export default OptionsMenu; 