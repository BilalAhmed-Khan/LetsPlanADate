/**
 * Notifee Call Notification Service
 * Handles call notifications using Notifee for better control and foreground notifications
 */
import notifee, { AndroidImportance, EventType, Event } from '@notifee/react-native';
import { Platform } from 'react-native';

const CALL_CHANNEL_ID = 'call_notifications';
const CALL_CHANNEL_NAME = 'Incoming Calls';

/**
 * Initialize the call notification channel (Android only)
 * This should be called once when the app starts
 */
export const initializeCallChannel = async () => {
  if (Platform.OS === 'android') {
    try {
      await notifee.createChannel({
        id: CALL_CHANNEL_ID,
        name: CALL_CHANNEL_NAME,
        importance: AndroidImportance.HIGH,
        sound: 'default',
        vibration: true,
        vibrationPattern: [300, 500],
        lights: true,
      });
      console.log('[NotifeeCallNotification] ✅ Call channel created');
    } catch (error) {
      console.error('[NotifeeCallNotification] ❌ Error creating channel:', error);
    }
  }
};

/**
 * Request notification permissions
 */
export const requestNotificationPermissions = async (): Promise<boolean> => {
  try {
    if (Platform.OS === 'android') {
      await notifee.requestPermission();
      return true;
    } else {
      // iOS
      const settings = await notifee.requestPermission();
      return settings.authorizationStatus >= 1; // Authorized or Provisional
    }
  } catch (error) {
    console.error('[NotifeeCallNotification] ❌ Error requesting permissions:', error);
    return false;
  }
};

/**
 * Show an incoming call notification
 * @param callData - Call invitation data
 * @returns Notification ID
 */
export const showCallNotification = async (callData: {
  callId: string;
  callerName: string;
  callerImage?: string;
  callType: 'video' | 'audio';
  callerUserId: string;
  chatId: string;
}): Promise<string | null> => {
  try {
    // Request permissions first
    const hasPermission = await requestNotificationPermissions();
    if (!hasPermission) {
      console.warn('[NotifeeCallNotification] ⚠️ Notification permissions not granted');
      return null;
    }

    // Ensure channel is created (Android)
    if (Platform.OS === 'android') {
      await initializeCallChannel();
    }

    const callTypeText = callData.callType === 'video' ? 'Video' : 'Audio';
    const title = `Incoming ${callTypeText} Call`;
    const body = `${callData.callerName} is calling you...`;

    const notificationId = await notifee.displayNotification({
      title,
      body,
      subtitle: callData.callerName,
      data: {
        callId: callData.callId,
        callerUserId: callData.callerUserId,
        chatId: callData.chatId,
        callType: callData.callType,
        callerName: callData.callerName,
        callerImage: callData.callerImage,
      },
      android: {
        channelId: CALL_CHANNEL_ID,
        importance: AndroidImportance.HIGH,
        pressAction: {
          id: 'default',
        },
        // Show full screen intent for incoming calls (Android 12+)
        fullScreenAction: {
          id: 'default',
        },
        // Add actions for Accept and Decline
        actions: [
          {
            title: 'Decline',
            pressAction: {
              id: 'decline',
            },
            icon: 'ic_close',
          },
          {
            title: 'Accept',
            pressAction: {
              id: 'accept',
            },
            icon: 'ic_check',
          },
        ],
        // Make it ongoing so it stays visible
        ongoing: true,
        // Auto cancel when user taps
        autoCancel: false,
        // Show notification even when app is in foreground
        showTimestamp: true,
        // Ringtone and vibration
        sound: 'default',
        vibrationPattern: [300, 500],
      },
      ios: {
        // iOS specific settings
        sound: 'default',
        categoryId: 'call',
        interruptionLevel: 'critical', // iOS 15+ - makes notification critical
        foregroundPresentationOptions: {
          alert: true,
          badge: true,
          sound: true,
        },
      },
    });

    console.log('[NotifeeCallNotification] ✅ Call notification displayed:', notificationId);
    return notificationId;
  } catch (error) {
    console.error('[NotifeeCallNotification] ❌ Error showing call notification:', error);
    return null;
  }
};

/**
 * Cancel a call notification
 * @param notificationId - Notification ID to cancel
 */
export const cancelCallNotification = async (notificationId: string) => {
  try {
    await notifee.cancelNotification(notificationId);
    console.log('[NotifeeCallNotification] ✅ Call notification cancelled:', notificationId);
  } catch (error) {
    console.error('[NotifeeCallNotification] ❌ Error cancelling notification:', error);
  }
};

/**
 * Cancel all call notifications
 */
export const cancelAllCallNotifications = async () => {
  try {
    await notifee.cancelAllNotifications();
    console.log('[NotifeeCallNotification] ✅ All call notifications cancelled');
  } catch (error) {
    console.error('[NotifeeCallNotification] ❌ Error cancelling all notifications:', error);
  }
};

/**
 * Set up notification action handlers
 * This should be called once when the app starts
 * @param onAccept - Callback when user accepts the call
 * @param onDecline - Callback when user declines the call
 * @returns Cleanup function
 */
export const setupNotificationActionHandlers = (
  onAccept: (data: any) => void,
  onDecline: (data: any) => void,
): (() => void) => {
  const unsubscribe = notifee.onForegroundEvent(({ type, detail }: Event) => {
    const { notification, pressAction } = detail;

    if (type === EventType.ACTION_PRESS) {
      const actionId = pressAction?.id;
      const notificationData = notification?.data;

      if (actionId === 'accept' && notificationData) {
        console.log('[NotifeeCallNotification] ✅ Call accepted from notification');
        onAccept(notificationData);
        // Cancel the notification
        if (notification?.id) {
          cancelCallNotification(notification.id);
        }
      } else if (actionId === 'decline' && notificationData) {
        console.log('[NotifeeCallNotification] ❌ Call declined from notification');
        onDecline(notificationData);
        // Cancel the notification
        if (notification?.id) {
          cancelCallNotification(notification.id);
        }
      } else if (actionId === 'default' && notificationData) {
        // User tapped the notification (not an action button)
        // You might want to navigate to the call screen or show the call UI
        console.log('[NotifeeCallNotification] 📱 Notification tapped');
      }
    } else if (type === EventType.DISMISSED) {
      // Notification was dismissed
      const notificationData = notification?.data;
      if (notificationData) {
        console.log('[NotifeeCallNotification] 🚫 Notification dismissed');
        onDecline(notificationData);
      }
    }
  });

  // Also handle background events (when app is in background)
  const unsubscribeBackground = notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;

    if (type === EventType.ACTION_PRESS) {
      const actionId = pressAction?.id;
      const notificationData = notification?.data;

      if (actionId === 'accept' && notificationData) {
        console.log('[NotifeeCallNotification] ✅ Call accepted from background notification');
        // Note: In background, you might need to use a different mechanism
        // to trigger navigation, like deep linking or a global event emitter
        onAccept(notificationData);
        if (notification?.id) {
          await cancelCallNotification(notification.id);
        }
      } else if (actionId === 'decline' && notificationData) {
        console.log('[NotifeeCallNotification] ❌ Call declined from background notification');
        onDecline(notificationData);
        if (notification?.id) {
          await cancelCallNotification(notification.id);
        }
      }
    }
  });

  // Return cleanup function
  return () => {
    unsubscribe();
    // Background event handler doesn't need cleanup, but we can note it
    console.log('[NotifeeCallNotification] 🧹 Notification handlers cleaned up');
  };
};
