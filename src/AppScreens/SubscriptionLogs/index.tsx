import { useCallback } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import SubscriptionCard from '../../Components/SubscriptionCard';
import Text from '../../Components/Text';
import { styles } from './styles';
import { heightPixel } from '../../Utils/helpers';
import { useGetUserSubscriptionsQuery } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';

interface Subscription {
  id: number;
  status: string;
  price_id?: string;
  product_id?: string;
  product_name?: string;
  trial_ends_at?: string | null;
  ends_at?: string | null;
  next_billing_date?: string;
  price_paid?: string;
}

const SubscriptionLogs = () => {
  const { t } = useTranslation('common');
  const { data: subscriptionsData, isLoading, error, refetch, isFetching } = useGetUserSubscriptionsQuery();

  // Refetch subscription details whenever user navigates to this screen
  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  if (isLoading) {
    return (
      <AppWrapper scroll contentContainerStyle={[styles.loadingContainer, { paddingTop: 0, minHeight: '100%' }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text size={16} style={styles.loadingText}>
            {t('subscriptionLogs.loading')}
          </Text>
        </View>
      </AppWrapper>
    );
  }

  console.log('subscriptionsData', subscriptionsData);

  if (error) {
    return (
      <AppWrapper scroll contentContainerStyle={{ paddingTop: 0 }}>
        <Text size={18} style={styles.errorText}>
          {t('subscriptionLogs.error')}
        </Text>
      </AppWrapper>
    );
  }

  // Handle the actual API response structure
  const subscription: Subscription | null = subscriptionsData?.subscription || null;
  const currentSubscriptions = subscription && subscription.status === 'active' ? [subscription] : [];
  const pastSubscriptions = subscription && subscription.status !== 'active' ? [subscription] : [];

  console.log('currentSubscriptions', currentSubscriptions);

  return (
    <AppWrapper
      scroll
      contentContainerStyle={{ paddingTop: 0 }}
      refreshing={isFetching && !isLoading}
      onRefresh={handleRefresh}
    >
      {isFetching && (
        <View style={localStyles.loaderOverlay} pointerEvents="none">
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      )}
      <Text size={22} style={[styles.headers, { marginTop: 0 }]}>
        {t('subscriptionLogs.currentHeader')}
      </Text>
      
      {currentSubscriptions.length > 0 ? (
        currentSubscriptions.map((subscription: Subscription, index: number) => (
          <SubscriptionCard
            key={index}
            title={subscription.product_name || t('subscriptionLogs.fallbackTitle')}
            subscriptionType={subscription.product_name || t('subscriptionLogs.fallbackTitle')}
            subscribedOn={t('subscriptionLogs.activeStatus')}
            expiresOn={subscription.next_billing_date || t('subscriptionLogs.notAvailable')}
            pricePaid={subscription.price_paid || t('subscriptionLogs.notAvailable')}
            discount=""
          />
        ))
      ) : (
        <View style={styles.emptyStateContainer}>
          <Text size={16} style={styles.emptyStateText}>
            {t('subscriptionLogs.noActive')}
          </Text>
        </View>
      )}

      <Text size={22} style={styles.headers}>
        {t('subscriptionLogs.pastHeader')}
      </Text>
      
      {pastSubscriptions.length > 0 ? (
        <View style={{ gap: heightPixel(20) }}>
          {pastSubscriptions.map((subscription: Subscription, index: number) => (
            <SubscriptionCard
              key={index}
              title={subscription.product_name || t('subscriptionLogs.fallbackTitle')}
              subscriptionType={t('subscriptionLogs.monthlyType')}
              subscribedOn={t('subscriptionLogs.inactiveStatus')}
              expiresOn={subscription.ends_at || t('subscriptionLogs.notAvailable')}
              pricePaid=""
              discount=""
            />
          ))}
        </View>
      ) : (
        <View style={styles.emptyStateContainer}>
          <Text size={16} style={styles.emptyStateText}>
            {t('subscriptionLogs.noPast')}
          </Text>
        </View>
      )}
    </AppWrapper>
  );
};

const localStyles = StyleSheet.create({
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
});

export default SubscriptionLogs;
