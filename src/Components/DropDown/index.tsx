import React, { useState } from 'react';
import {
  Modal,
  TouchableOpacity,
  View,
  FlatList,
  Image,
  ViewStyle,
} from 'react-native';
import styles from './styles';
import { images } from '../../Assets/Images';
import Text from '../Text';
import { useFormikContext } from 'formik';
import { vh } from '../../Utils/helpers';

type DropdownItem = {
  id: string | number;
  title: string;
  style: ViewStyle;
};

type DropdownProps = {
  items: DropdownItem[];
  selectedItem?: DropdownItem | null;
  onItemSelect: (item: DropdownItem) => void;
  placeholder?: string;
  label?: string;
  required?: boolean;
  style?: ViewStyle;
  labelStyle?: ViewStyle;
  error?: string;
  name?: string;
};

const Dropdown: React.FC<DropdownProps> = ({
  items,
  selectedItem,
  onItemSelect,
  placeholder = 'Select',
  label,
  required,
  style,
  labelStyle,
  name,
  error
}) => {
  const formik = name ? useFormikContext() : null;

  const [modalVisible, setModalVisible] = useState(false);

  const handleSelect = (item: DropdownItem) => {
    onItemSelect(item);
    setModalVisible(false);
  };

  const errorName =
    name &&
      formik?.touched[name as keyof typeof formik.touched] &&
      formik?.errors[name as keyof typeof formik.errors]
      ? formik.errors[name as keyof typeof formik.errors]
      : null;

  return (
    <View style={{ marginTop: vh * 3 }}>
      {label && (
        <View style={{ flexDirection: 'row', marginBottom: 5 }}>
          <Text
            size={13}
            family="JosefinSans"
            weight="bold"
            style={[styles.label, labelStyle]}>
            {label}
          </Text>
          {required && <Text weight='bold' style={styles.required}>*</Text>}
        </View>
      )}

      <TouchableOpacity
        style={[styles.triggerButton, style]}
        onPress={() => setModalVisible(true)}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flex: 1
          }}>
          <Text style={styles.triggerText}>
            {selectedItem ? selectedItem.title : placeholder}
          </Text>
          <Image
            source={images.icons.dropdown}
            style={styles.dropdownIcon}
            resizeMode="contain"
          />
        </View>
      </TouchableOpacity>

      <Modal
        transparent
        visible={modalVisible}
        statusBarTranslucent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}>
        <TouchableOpacity
          activeOpacity={1}
          style={styles.overlay}
          onPressOut={() => setModalVisible(false)}>
          <View style={styles.modalContainer}>
            <FlatList
              data={items}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  style={[styles.itemContainer, { borderBottomWidth: index >= items?.length - 1 ? 0 : 1 }]}
                  onPress={() => handleSelect(item)}>
                  <Text style={styles.itemText}>{item.title}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
      {errorName || error ? (
        <Text style={styles.errorText}>{errorName || error}</Text>
      ) : null}
    </View>
  );
};

export default Dropdown;
