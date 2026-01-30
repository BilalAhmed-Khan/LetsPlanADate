import { useCallback } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import SubscriptionCard from '../../Components/SubscriptionCard';
import Text from '../../Components/Text';
import { styles } from './styles';
import { heightPixel } from '../../Utils/helpers';
import { useGetUserSubscriptionsQuery } from '../../Redux/Apis/User';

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
          <Text size={16} style={styles.loadingText}>Loading subscriptions...</Text>
        </View>
      </AppWrapper>
    );
  }

  console.log('subscriptionsData', subscriptionsData);

  if (error) {
    return (
      <AppWrapper scroll contentContainerStyle={{ paddingTop: 0 }}>
        <Text size={18} style={styles.errorText}>
          Error loading subscriptions. Please try again.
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
        Current Subscription
      </Text>
      
      {currentSubscriptions.length > 0 ? (
        currentSubscriptions.map((subscription: Subscription, index: number) => (
          <SubscriptionCard
            key={index}
            title={subscription.product_name || 'Subscription'}
            subscriptionType={subscription.product_name || 'Subscription'}
            subscribedOn="Active"
            expiresOn={subscription.next_billing_date || 'N/A'}
            pricePaid={subscription.price_paid || 'N/A'}
            discount=""
          />
        ))
      ) : (
        <View style={styles.emptyStateContainer}>
          <Text size={16} style={styles.emptyStateText}>
            No active subscriptions found
          </Text>
        </View>
      )}

      <Text size={22} style={styles.headers}>
        Past Subscription
      </Text>
      
      {pastSubscriptions.length > 0 ? (
        <View style={{ gap: heightPixel(20) }}>
          {pastSubscriptions.map((subscription: Subscription, index: number) => (
            <SubscriptionCard
              key={index}
              title={subscription.product_name || 'Subscription'}
              subscriptionType="Monthly"
              subscribedOn="Inactive"
              expiresOn={subscription.ends_at || 'N/A'}
              pricePaid=""
              discount=""
            />
          ))}
        </View>
      ) : (
        <View style={styles.emptyStateContainer}>
          <Text size={16} style={styles.emptyStateText}>
            No past subscriptions found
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
