import React, {useMemo, useState} from 'react';
import {View, TouchableOpacity, StyleSheet, ActivityIndicator} from 'react-native';
import {useTranslation} from 'react-i18next';
import {heightPixel, vh, widthPixel} from '../../Utils/helpers';
import Text from '../Text';
import Row from '../Row';
import {colors} from '../../Utils/color';
import {DialogBox} from '../Popups/DialogBox';
import {useGetBlockedUsersQuery} from '../../Redux/Apis/User';

type BlockedUser = {
  id: number;
  full_name?: string | null;
  username?: string | null;
  status?: number | string;
};

const BlockedUserTable = () => {
  const {t} = useTranslation('common');
  const {data, isLoading} = useGetBlockedUsersQuery();

  const [unblock, setUnblock] = useState(false);
  const [unblockSuccessful, setUnblockSuccessful] = useState(false);
  const [selectedUserName, setSelectedUserName] = useState('');

  const blockedUsers: BlockedUser[] = useMemo(
    () => (data?.data ?? []) as BlockedUser[],
    [data],
  );

  const handleUnblock = (id: number) => {
    console.log(`Unblock user with ID: ${id}`);
  };

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.orange} />
      </View>
    );
  }

  return (
    <>
      <View style={styles.table}>
        <Row
          style={{
            backgroundColor: colors.secondary,
            marginVertical: 0,
            paddingVertical: heightPixel(12),
            borderBottomWidth: 1,
            borderColor: '#999999',
          }}>
          <View style={{flex: 0.15, alignItems: 'center'}}>
            <Text weight="semibold" family="PlusJakartaSans">
              #
            </Text>
          </View>
          <View style={{flex: 0.35}}>
            <Text weight="semibold" family="PlusJakartaSans">
              {t('blockedUser.table.username')}
            </Text>
          </View>
          <View style={{flex: 0.25}}>
            <Text weight="semibold" family="PlusJakartaSans">
              {t('blockedUser.table.status')}
            </Text>
          </View>
          <View style={{flex: 0.25}}>
            <Text weight="semibold" family="PlusJakartaSans">
              {t('blockedUser.table.action')}
            </Text>
          </View>
        </Row>
        {blockedUsers?.map((item, index) => {
          const displayName =
            item.username ||
            item.full_name ||
            t('blockedUser.table.unknownUser');
          const statusLabel =
            typeof item.status === 'number'
              ? item.status === 1
                ? t('blockedUser.table.blocked')
                : String(item.status)
              : item.status || t('blockedUser.table.blocked');

          return (
            <Row
              key={item.id}
              style={{
                marginVertical: 0,
                paddingVertical: heightPixel(12),
                borderBottomWidth:
                  index < (blockedUsers?.length ?? 0) - 1 ? 1 : 0,
                borderColor: '#999999',
              }}>
              <View style={{flex: 0.15, alignItems: 'center'}}>
                <Text weight="semibold" size={16}>
                  {index + 1}
                </Text>
              </View>
              <View style={{flex: 0.35}}>
                <Text lines={1}>{displayName}</Text>
              </View>
              <View style={{flex: 0.25}}>
                <Text
                  style={{color: colors.purple}}
                  family="PlusJakartaSans"
                  weight="semibold"
                  size={12}>
                  {statusLabel}
                </Text>
              </View>
              <View style={{flex: 0.25}}>
                <TouchableOpacity
                  onPress={() => {
                    setUnblock(true);
                    setSelectedUserName(displayName);
                  }}>
                  <Text
                    style={{
                      color: colors.purple,
                      textDecorationLine: 'underline',
                    }}
                    family="PlusJakartaSans"
                    weight="semibold"
                    size={12}>
                    {t('blockedUser.table.unblock')}
                  </Text>
                </TouchableOpacity>
              </View>
            </Row>
          );
        })}
      </View>

      <DialogBox
        visible={unblock}
        heading={t('blockedUser.dialogs.confirm.heading')}
        status="warning"
        subheading={t('blockedUser.dialogs.confirm.subheading')}
        onClose={() => setUnblock(false)}
        button={[
          {
            text: t('blockedUser.dialogs.confirm.yes'),
            onPress: () => {
              setUnblock(false);
              setUnblockSuccessful(true);
            },
          },
          {
            text: t('blockedUser.dialogs.confirm.no'),
            onPress: () => setUnblock(false),
          },
        ]}
      />

      <DialogBox
        visible={unblockSuccessful}
        heading={t('blockedUser.dialogs.success.heading')}
        status="correct"
        subheading={t('blockedUser.dialogs.success.subheading', {
          username: selectedUserName,
        })}
        onClose={() => setUnblockSuccessful(false)}
        button={[
          {
            text: t('blockedUser.dialogs.success.ok'),
            onPress: () => {
              setUnblockSuccessful(false);
            },
          },
        ]}
      />
    </>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: heightPixel(400),
  },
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
