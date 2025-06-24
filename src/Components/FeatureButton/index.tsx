import React, {useState} from 'react';
import {View, TouchableOpacity} from 'react-native';
import styles from './styles';
import Text from '../Text';

type Tab = {
  key: string;
  title: string;
};

type TabButtonsProps = {
  tabs: Tab[];
  activeTab: string;
  setActiveTab: (key: string) => void;
};

const TabButtons: React.FC<TabButtonsProps> = ({
  tabs,
  activeTab,
  setActiveTab,
}) => {
  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.key}
          style={[
            styles.button,
            activeTab === tab.key ? styles.activeButton : styles.inactiveButton,
          ]}
          onPress={() => setActiveTab(tab.key)}>
          <Text
            family="JosefinSans"
            size={12}
            style={[
              activeTab === tab.key ? styles.activeText : styles.inactiveText,
            ]}>
            {tab.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TabButtons;
