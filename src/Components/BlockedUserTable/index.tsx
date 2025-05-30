import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';

const blockedUsers = [
  {id: 1, name: 'Eva Thomson'},
  {id: 2, name: 'Abbey Thomson'},
  {id: 3, name: 'Thomson James'},
  {id: 4, name: 'Maxliam James'},
  {id: 5, name: 'Maxliam James'},
];

const BlockedUserTable = () => {
  const handleUnblock = (id: number) => {
    console.log(`Unblock user with ID: ${id}`);
  };

  return (
    <View style={styles.table}>
      <View style={[styles.row, styles.headerRow]}>
        <Text style={[styles.cell, styles.headerCell, {width: widthPixel(50)}]}>
          #
        </Text>
        <Text style={[styles.cell, styles.usernameCell, {flex: 1}]}>
          Username
        </Text>
        <Text style={[styles.cell, styles.headerCell, {width: widthPixel(80)}]}>
          Status
        </Text>
      </View>

      {blockedUsers.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <Text style={[styles.cell, {width: widthPixel(50)}]}>
            {index + 1}
          </Text>
          <Text style={[styles.cell, {flex: 1, paddingLeft: widthPixel(60)}]}>
            {item.name}
          </Text>
          <TouchableOpacity onPress={() => handleUnblock(item.id)}>
            <Text
              style={[
                styles.cell,
                styles.unblockText,
                {width: widthPixel(80)},
              ]}>
              Unblock
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  table: {
    width: widthPixel(333),
    marginTop: vh * 4,
    borderWidth: 1.5,
    borderColor: '#999999',
    borderRadius: 6,
    marginHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  headerRow: {
    backgroundColor: '#FFFFFF',
  },
  cell: {
    paddingVertical: heightPixel(12),
    paddingHorizontal: widthPixel(12),
    fontSize: 14,
    color: '#333',
  },
  headerCell: {
    fontWeight: '600',
    color: '#000',
  },
  unblockText: {
    color: '#413EC1',
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  usernameCell: {
    color: '#000',
    textAlign: 'center',
    paddingRight: widthPixel(20),
  },
});

export default BlockedUserTable;
