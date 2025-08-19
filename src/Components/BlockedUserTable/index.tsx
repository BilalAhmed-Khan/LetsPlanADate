import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../Text';
import Row from '../Row';
import { colors } from '../../Utils/color';
import { DialogBox } from '../Popups/DialogBox';

const blockedUsers = [
  { id: 1, name: 'Eva Thomson', status: "Block" },
  { id: 2, name: 'Abbey Thomson', status: "Block" },
  { id: 3, name: 'Thomson James', status: "Block" },
  { id: 4, name: 'Maxliam James', status: "Block" },
  { id: 5, name: 'Maxliam James', status: "Block" },
];

const BlockedUserTable = () => {

  const [unblock, setUnblock] = useState(false)
  const [unblockSuccessful, setUnblockSuccessful] = useState(false)
  const [selectedUserName, setSelectedUserName] = useState('')

  const handleUnblock = (id: number) => {
    console.log(`Unblock user with ID: ${id}`);
  };

  return (
    <>
      <View style={styles.table}>
        <Row style={{ backgroundColor: colors.secondary, marginVertical: 0, paddingVertical: heightPixel(12), borderBottomWidth: 1, borderColor: '#999999' }}>
          <View style={{ flex: 0.15, alignItems: "center" }}>
            <Text weight='semibold' family='PlusJakartaSans'>#</Text>
          </View>
          <View style={{ flex: 0.35 }}>
            <Text weight='semibold' family='PlusJakartaSans'>Username</Text>
          </View>
          <View style={{ flex: 0.25 }}>
            <Text weight='semibold' family='PlusJakartaSans'>Status</Text>
          </View>
          <View style={{ flex: 0.25 }}>
            <Text weight='semibold' family='PlusJakartaSans'>Wants to</Text>
          </View>
        </Row>
        {
          blockedUsers?.map((item, index) => (
            <Row style={{ marginVertical: 0, paddingVertical: heightPixel(12), borderBottomWidth: index < blockedUsers.length - 1 ? 1 : 0, borderColor: '#999999' }}>
              <View style={{ flex: 0.15, alignItems: "center" }}>
                <Text weight='semibold' size={16}>{index + 1}</Text>
              </View>
              <View style={{ flex: 0.35 }}>
                <Text lines={1} >{item.name}</Text>
              </View>
              <View style={{ flex: 0.25 }}>
                <Text style={{ color: colors.purple }} family='PlusJakartaSans' weight='semibold' size={12}>{item.status}</Text>
              </View>
              <View style={{ flex: 0.25 }}>
                <TouchableOpacity onPress={() => {
                  setUnblock(true)
                  setSelectedUserName(item.name)
                }}>
                  <Text style={{ color: colors.purple, textDecorationLine: "underline" }} family='PlusJakartaSans' weight='semibold' size={12}>Unblock</Text>
                </TouchableOpacity>
              </View>
            </Row >
          ))
        }
      </View >

      <DialogBox
        visible={unblock}
        heading='Unblock'
        status="warning"
        subheading="Are you sure you want to unblock this user?"
        onClose={() => setUnblock(false)}
        button={[
          {
            text: 'Yes',
            onPress: () => {
              setUnblock(false);
              setUnblockSuccessful(true);
            }
          },
          {
            text: 'No',
            onPress: () => setUnblock(false),
          },
        ]}
      />

      <DialogBox
        visible={unblockSuccessful}
        heading='Unblock Successful'
        status="correct"
        subheading={`${selectedUserName} unblocked successfully`}
        onClose={() => setUnblockSuccessful(false)}
        button={[
          {
            text: 'Ok',
            onPress: () => {
              setUnblockSuccessful(false);
              // setWatchSuccessDialogVisible(true);
            }
          }
        ]}
      />
    </>
  )

  return (
    <View style={styles.table}>
      <View style={[styles.row, styles.headerRow]}>
        <Text style={[styles.cell, styles.headerCell, { flex: 0.1 }]}>
          #
        </Text>
        <Text style={[styles.cell, styles.usernameCell, { flex: 0.6 }]}>
          Username
        </Text>
        <Text style={[styles.cell, styles.headerCell, { flex: 0.15 }]}>
          Status
        </Text>
        <Text style={[styles.cell, styles.headerCell, { flex: 0.15 }]}>
          Wants to
        </Text>
      </View>

      {blockedUsers.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <Text style={[styles.cell, { flex: 0.1 }]}>
            {index + 1}
          </Text>
          <Text style={[styles.cell, { flex: 0.6 }]}>
            {item.name}
          </Text>
          <Text style={[styles.cell, { flex: 0.15 }]}>
            {item.status}
          </Text>
          <TouchableOpacity onPress={() => handleUnblock(item.id)}>
            <Text
              style={[
                styles.cell,
                styles.unblockText,
                { flex: 0.15 }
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
    width: "100%",
    borderWidth: 1,
    borderColor: '#999999',
    borderRadius: 6,
    overflow: "hidden"
    // marginHorizontal: 16,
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
    // paddingVertical: heightPixel(12),
    // paddingHorizontal: widthPixel(12),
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
