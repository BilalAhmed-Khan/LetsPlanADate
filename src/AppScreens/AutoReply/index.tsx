import { View, Modal, ActivityIndicator } from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import InputField from '../../Components/InputField';
import { colors } from '../../Utils/color';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import Text from '../../Components/Text';
import CircleToggle from '../../Components/CircleToggle';
import Row from '../../Components/Row';
import { styles } from './styles';
import Button from '../../Components/Button';
import { DialogBox } from '../../Components/Popups/DialogBox';
import React, { useState } from 'react';
import { useSetAutoReplyMutation, useGetAutoRepliesQuery, useToggleAutoReplyMutation } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';

interface AutoReplyItem {
  id: number;
  user_id: number;
  message: string;
  is_active: number;
  created_at: string;
  updated_at: string;
}

const AutoReply = () => {
  const { t } = useTranslation('common');
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedReplyId, setSelectedReplyId] = useState<number | null>(null);
  const [setAutoReply] = useSetAutoReplyMutation();
  const [toggleAutoReply] = useToggleAutoReplyMutation();
  const { data: autoRepliesData, refetch: refetchAutoReplies, isLoading: isLoadingReplies } = useGetAutoRepliesQuery();

  const autoReplies: AutoReplyItem[] = autoRepliesData?.data || [];

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // If a reply is selected, call toggle API with the ID
      if (selectedReplyId !== null) {
        await toggleAutoReply({ id: selectedReplyId }).unwrap();
        setSelectedReplyId(null); // Clear the selection
      } else if (message.trim()) {
        // Otherwise, create a new auto reply with custom message
        await setAutoReply({ message: message.trim() }).unwrap();
        setMessage(''); // Clear the input
      } else {
        // Neither selected nor custom message provided
        setIsLoading(false);
        // You might want to show an error here if neither is selected/entered
        return;
      }

      setIsLoading(false);
      setDialogVisible(true);
      // Refetch auto replies to show the updated list
      refetchAutoReplies();
    } catch (error) {
      console.error('Error saving auto reply:', error);
      setIsLoading(false);
      // You might want to show an error modal here
    }
  };

  const handleToggleReply = (replyId: number) => {
    setSelectedReplyId(selectedReplyId === replyId ? null : replyId);
  };

  return (
    <AppWrapper contentContainerStyle={{ paddingTop: heightPixel(10) }} scroll>

      <InputField
        returnKeyType="next"
        label={t('autoReply.createYourOwnReply')}
        placeholder={t('autoReply.writeHere')}
        placeholderTextColor={colors.darkBlue}
        multiline
        value={message}
        onChangeText={setMessage}
        containerStyle={{ marginTop: 0 }}
        textInputContainerStyle={{
          height: heightPixel(105),
          width: widthPixel(273),
          borderRadius: vh * 3,
        }}
      />
      <View style={{ alignSelf: 'flex-start', marginRight: widthPixel(2) }}>
        <Text size={22} style={{ textAlign: 'left', marginTop: heightPixel(30) }}>
          {t('autoReply.chooseAutoReply')}
        </Text>

        {isLoadingReplies ? (
          <View style={{ marginTop: heightPixel(20), alignItems: 'center' }}>
            <ActivityIndicator size="small" color={colors.orange} />
            <Text size={14} style={{ marginTop: heightPixel(10) }}>
              {t('autoReply.loadingAutoReplies')}
            </Text>
          </View>
        ) : autoReplies.length > 0 ? (
          autoReplies.map((reply) => (
            <Row key={reply.id} style={{ marginTop: heightPixel(10) }}>
              <CircleToggle
                selected={selectedReplyId === reply.id}
                onToggle={() => handleToggleReply(reply.id)}
              />
              <View style={styles.whitecontainer}>
                <Text size={11} style={styles.border} weight="semibold">
                  {reply.message}
                </Text>
              </View>
            </Row>
          ))
        ) : (
          <View style={{ marginTop: heightPixel(20) }}>
            <Text size={14} style={{ textAlign: 'center', color: colors.darkBlue }}>
              {t('autoReply.noAutoRepliesFound')}
            </Text>
          </View>
        )}

        <Button
          text={t('autoReply.save')}
          style={{ width: widthPixel(343), height: heightPixel(56), marginTop: heightPixel(20) }}
          onPress={handleSave}
        />
      </View>

      {/* Midscreen Loader */}
      <Modal
        visible={isLoading}
        transparent
        animationType="fade"
        statusBarTranslucent>
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={{
            backgroundColor: 'white',
            borderRadius: widthPixel(10),
            padding: widthPixel(30),
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: widthPixel(200),
            minHeight: heightPixel(120),
          }}>
            <ActivityIndicator size="large" color={colors.orange} />
            <Text 
              family="PlusJakartaSans" 
              size={16} 
              weight="medium"
              style={{ 
                marginTop: heightPixel(15),
                textAlign: 'center',
                color: colors.darkBlack
              }}>
              {t('autoReply.savingAutoReply')}
            </Text>
          </View>
        </View>
      </Modal>

      {/* Success Modal */}
      <DialogBox
        visible={isDialogVisible}
        onClose={() => setDialogVisible(false)}
        heading={t('autoReply.successful')}
        subheading={t('autoReply.autoReplySavedSuccess')}
        status="correct"
        button={[
          {
            text: t('autoReply.ok'),
            onPress: () => {
              setDialogVisible(false);
              // Refetch to ensure the list is up to date
              refetchAutoReplies();
            },
            isLoading: false,
          },
        ]}
      />
    </AppWrapper>
  );
};
export default AutoReply;
