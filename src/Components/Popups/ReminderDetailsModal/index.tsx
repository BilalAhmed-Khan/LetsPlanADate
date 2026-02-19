import React, {FC, useEffect} from 'react';
import {Image, Modal, TouchableOpacity, View, ActivityIndicator} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useTranslation} from 'react-i18next';
import {images} from '../../../Assets/Images';
import {heightPixel, widthPixel} from '../../../Utils/helpers';
import {colors} from '../../../Utils/color';
import Text from '../../Text';
import {styles} from './styles';
import {useGetReminderByIdQuery} from '../../../Redux/Apis/User';

const ReminderDetailsModal: FC<{
  visible: boolean;
  onClose: () => void;
  reminderId: number | null;
}> = ({visible, onClose, reminderId}) => {
  const { t } = useTranslation('common');
  const {
    data: reminderData,
    isLoading,
    error,
  } = useGetReminderByIdQuery(
    {id: reminderId!},
    {skip: !reminderId || !visible},
  );

  const reminder = reminderData?.data;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <BlurView
        style={styles.absoluteStyle}
        blurType="light"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.modalContainer}>
        <View style={styles.dialogContainer}>
          <KeyboardAwareScrollView
            enableOnAndroid={true}
            enableAutomaticScroll={true}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{flexGrow: 1}}>
            <View style={styles.headerRow}>
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: widthPixel(20),
                }}>
                <Text
                  size={24}
                  weight="regular"
                  family="JosefinSans"
                  style={styles.title}>
                  {t('reminders.details.title')}
                </Text>
              </View>
              <TouchableOpacity onPress={onClose} style={styles.crossContainer}>
                <Image
                  source={images.icons.cross}
                  style={{
                    width: widthPixel(15),
                    height: heightPixel(15),
                    resizeMode: 'contain',
                  }}
                />
              </TouchableOpacity>
            </View>

            {isLoading ? (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: heightPixel(200),
                }}>
                <ActivityIndicator size="large" color={colors.orange} />
                <Text
                  size={14}
                  weight="medium"
                  family="JosefinSans"
                  style={{marginTop: heightPixel(10)}}>
                  {t('reminders.details.loading')}
                </Text>
              </View>
            ) : error ? (
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: heightPixel(200),
                }}>
                <Text
                  size={16}
                  weight="medium"
                  family="JosefinSans"
                  style={{color: colors.red, textAlign: 'center'}}>
                  {t('reminders.details.loadFailed')}
                </Text>
              </View>
            ) : reminder ? (
              <>
                <View style={styles.detailSection}>
                  <Text
                    size={14}
                    weight="bold"
                    family="JosefinSans"
                    style={styles.label}>
                    {t('reminders.details.fieldTitle')}
                  </Text>
                  <View style={styles.valueContainer}>
                    <Text
                      size={16}
                      weight="regular"
                      family="JosefinSans"
                      style={styles.valueText}>
                      {reminder.title}
                    </Text>
                  </View>
                </View>

                <View style={styles.detailSection}>
                  <Text
                    size={14}
                    weight="bold"
                    family="JosefinSans"
                    style={styles.label}>
                    {t('reminders.details.fieldDescription')}
                  </Text>
                  <View style={styles.valueContainer}>
                    <Text
                      size={16}
                      weight="regular"
                      family="JosefinSans"
                      style={styles.valueText}>
                      {reminder.description || t('reminders.details.noDescription')}
                    </Text>
                  </View>
                </View>

                <View style={styles.detailSection}>
                  <Text
                    size={14}
                    weight="bold"
                    family="JosefinSans"
                    style={styles.label}>
                    {t('reminders.details.fieldDate')}
                  </Text>
                  <View style={styles.valueContainer}>
                    <View style={styles.iconRow}>
                      <Image
                        source={images.icons.calendar}
                        style={styles.detailIcon}
                      />
                      <Text
                        size={16}
                        weight="regular"
                        family="JosefinSans"
                        style={styles.valueText}>
                        {reminder.reminder_date}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.detailSection}>
                  <Text
                    size={14}
                    weight="bold"
                    family="JosefinSans"
                    style={styles.label}>
                    {t('reminders.details.fieldTime')}
                  </Text>
                  <View style={styles.valueContainer}>
                    <View style={styles.iconRow}>
                      <Image
                        source={images.icons.clock}
                        style={styles.detailIcon}
                      />
                      <Text
                        size={16}
                        weight="regular"
                        family="JosefinSans"
                        style={styles.valueText}>
                        {reminder.reminder_time?.substring(0, 5) || reminder.reminder_time}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.detailSection}>
                  <Text
                    size={14}
                    weight="bold"
                    family="JosefinSans"
                    style={styles.label}>
                    {t('reminders.details.fieldStatus')}
                  </Text>
                  <View style={styles.valueContainer}>
                    <View
                      style={[
                        styles.statusBadge,
                        reminder.is_completed
                          ? styles.statusCompleted
                          : styles.statusPending,
                      ]}>
                      <Text
                        size={14}
                        weight="semibold"
                        family="JosefinSans"
                        style={styles.statusText}>
                        {reminder.is_completed ? t('reminders.details.statusCompleted') : t('reminders.details.statusPending')}
                      </Text>
                    </View>
                  </View>
                </View>

                {reminder.full_datetime && (
                  <View style={styles.detailSection}>
                    <Text
                      size={14}
                      weight="bold"
                      family="JosefinSans"
                      style={styles.label}>
                      {t('reminders.details.fullDateTime')}
                    </Text>
                    <View style={styles.valueContainer}>
                      <Text
                        size={16}
                        weight="regular"
                        family="JosefinSans"
                        style={styles.valueText}>
                        {reminder.full_datetime}
                      </Text>
                    </View>
                  </View>
                )}
              </>
            ) : null}
          </KeyboardAwareScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default ReminderDetailsModal;
