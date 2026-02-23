import React from 'react';
import {
    Modal,
    View,
    StyleSheet,
    Image,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import Text from '../Text';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { images } from '../../Assets/Images';
import { useTranslation } from 'react-i18next';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface IncomingCallModalProps {
    visible: boolean;
    callerName: string;
    callerImage?: string;
    callType: 'video' | 'audio';
    onAccept: () => void;
    onDecline: () => void;
}

const IncomingCallModal: React.FC<IncomingCallModalProps> = ({
    visible,
    callerName,
    callerImage,
    callType,
    onAccept,
    onDecline,
}) => {
    const { t } = useTranslation('common');
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    {/* Caller Image */}
                    <View style={styles.avatarContainer}>
                        <Image
                            source={
                                callerImage && /^https?:\/\//.test(callerImage)
                                    ? { uri: callerImage }
                                    : images.icons.woman
                            }
                            style={styles.avatar}
                        />
                    </View>

                    {/* Caller Name */}
                    <Text
                        size={24}
                        family="PlusJakartaSans"
                        weight="bold"
                        style={styles.callerName}
                    >
                        {callerName}
                    </Text>

                    {/* Call Type */}
                    <Text
                        size={16}
                        family="PlusJakartaSans"
                        weight="medium"
                        style={styles.callType}
                    >
                        {callType === 'video' ? t('chatDetails.incomingVideoCall') : t('chatDetails.incomingAudioCall')}
                    </Text>

                    {/* Action Buttons */}
                    <View style={styles.actionsContainer}>
                        {/* Decline Button */}
                        <TouchableOpacity
                            style={[styles.actionButton, styles.declineButton]}
                            onPress={onDecline}
                            activeOpacity={0.7}
                        >
                            <View style={styles.buttonIconContainer}>
                                <Image
                                    source={images.icons.cross}
                                    style={styles.buttonIcon}
                                    tintColor="#fff"
                                />
                            </View>
                            <Text
                                size={14}
                                family="PlusJakartaSans"
                                weight="semibold"
                                style={styles.buttonText}
                            >
                                {t('chatDetails.declineCall')}
                            </Text>
                        </TouchableOpacity>

                        {/* Accept Button */}
                        <TouchableOpacity
                            style={[styles.actionButton, styles.acceptButton]}
                            onPress={onAccept}
                            activeOpacity={0.7}
                        >
                            <View style={styles.buttonIconContainer}>
                                <Image
                                    source={
                                        callType === 'video'
                                            ? images.icons.record
                                            : images.icons.cell
                                    }
                                    style={styles.buttonIcon}
                                    tintColor="#fff"
                                />
                            </View>
                            <Text
                                size={14}
                                family="PlusJakartaSans"
                                weight="semibold"
                                style={styles.buttonText}
                            >
                                {t('chatDetails.acceptCall')}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: screenWidth * 0.85,
        backgroundColor: '#fff',
        borderRadius: widthPixel(20),
        padding: heightPixel(30),
        alignItems: 'center',
    },
    avatarContainer: {
        marginBottom: heightPixel(20),
    },
    avatar: {
        width: widthPixel(100),
        height: widthPixel(100),
        borderRadius: widthPixel(50),
        backgroundColor: '#f0f0f0',
    },
    callerName: {
        color: '#000',
        marginBottom: heightPixel(8),
        textAlign: 'center',
    },
    callType: {
        color: '#666',
        marginBottom: heightPixel(30),
        textAlign: 'center',
    },
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        gap: widthPixel(20),
    },
    actionButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: heightPixel(12),
        borderRadius: widthPixel(12),
    },
    declineButton: {
        backgroundColor: '#FF3B30',
    },
    acceptButton: {
        backgroundColor: '#34C759',
    },
    buttonIconContainer: {
        marginBottom: heightPixel(8),
    },
    buttonIcon: {
        width: widthPixel(24),
        height: widthPixel(24),
        resizeMode: 'contain',
    },
    buttonText: {
        color: '#fff',
    },
});

export default IncomingCallModal;
