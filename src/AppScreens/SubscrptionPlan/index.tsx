import { View, ActivityIndicator, Alert } from 'react-native';
import { useState } from 'react';
import Button from '../../Components/Button';
import SubscriptionOptions from '../../Components/PlanCard';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';
import { colors } from '../../Utils/color';
import Row from '../../Components/Row';
import { useGetSubscriptionPlansQuery } from '../../Redux/Apis/User';

const Subscriptionplan = () => {
  const [retryCount, setRetryCount] = useState(0);
  const [selectedBasicPlan, setSelectedBasicPlan] = useState<any>(null);
  const [selectedStandardPlan, setSelectedStandardPlan] = useState<any>(null);
  const [selectedPremiumPlan, setSelectedPremiumPlan] = useState<any>(null);
  
  const { data: plansData, isLoading, error, refetch } = useGetSubscriptionPlansQuery();

  if (isLoading) {
    return (
      <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text family="PlusJakartaSans" size={16} style={{ marginTop: heightPixel(20) }}>
          Loading subscription plans...
        </Text>
      </AppWrapper>
    );
  }

  if (error) {
    return (
      <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <Text family="PlusJakartaSans" size={16} style={{ textAlign: 'center', color: colors.red }}>
          Failed to load subscription plans. Please try again.
        </Text>
        <Button
          text="Retry"
          onPress={() => {
            setRetryCount(prev => prev + 1);
            refetch();
          }}
          style={{ marginTop: heightPixel(20) }}
        />
      </AppWrapper>
    );
  }

  const plans = plansData?.data || [];

  // Group plans by type (Basic, Standard, Premium)
  const basicPlans = plans.filter((plan: any) => plan.name.toLowerCase().includes('basic'));
  const standardPlans = plans.filter((plan: any) => plan.name.toLowerCase().includes('standard'));
  const premiumPlans = plans.filter((plan: any) => plan.name.toLowerCase().includes('premium'));

  const handleBasicPlanSelect = (plan: any) => {
    setSelectedBasicPlan(plan);
  };

  const handleStandardPlanSelect = (plan: any) => {
    setSelectedStandardPlan(plan);
  };

  const handlePremiumPlanSelect = (plan: any) => {
    setSelectedPremiumPlan(plan);
  };

  const handleChoosePlan = (selectedPlan: any, planType: string) => {
    if (!selectedPlan) {
      Alert.alert('Select Plan', `Please select a ${planType} plan first`);
      return;
    }

    // Navigate to StripeCheckout with plan details
    navigate('AppNavigation', {
      screen: 'StripeCheckout',
      params: {
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        price: selectedPlan.price,
        interval: selectedPlan.interval,
        stripePriceId: selectedPlan.stripe_price_id,
        planSlug: selectedPlan.slug,
      },
    });
  };

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <Button
        text="View Subscription Log"
        secondary
        onPress={() => {
          navigate('AppNavigation', { screen: 'SubscriptionLogs' });
        }}
      />

      {/* Basic Subscription Plan */}
      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{ marginBottom: heightPixel(5), width: '100%', alignSelf: 'center', textAlign: 'center' }}>
        Basic Subscription Plan
      </Text>
      <View style={{ width: "95%" }}>
        <Row style={{ gap: widthPixel(10) }}>
          <View style={{ height: heightPixel(6), width: heightPixel(6), borderRadius: heightPixel(4), backgroundColor: colors.black }} />
          <Text family="PlusJakartaSans" size={14}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            euismod.
          </Text>
        </Row>
        <Row style={{ gap: widthPixel(10) }}>
          <View style={{ height: heightPixel(6), width: heightPixel(6), borderRadius: heightPixel(4), backgroundColor: colors.black }} />
          <Text family="PlusJakartaSans" size={14}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            euismod.
          </Text>
        </Row>
        <Row style={{ gap: widthPixel(10) }}>
          <View style={{ height: heightPixel(6), width: heightPixel(6), borderRadius: heightPixel(4), backgroundColor: colors.black }} />
          <Text family="PlusJakartaSans" size={14}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            euismod.
          </Text>
        </Row>
      </View>
      <SubscriptionOptions plan={basicPlans} onPlanSelect={handleBasicPlanSelect} />
      <Button
        text="Choose Plan"
        onPress={() => handleChoosePlan(selectedBasicPlan, 'Basic')}
      />

      {/* Standard Subscription Plan */}
      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{ marginBottom: vh * 3, width: '100%', alignSelf: 'center', textAlign: 'center' }}>
        Standard Subscription Plan
      </Text>

      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, marginBottom: vh * 2, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>

      <SubscriptionOptions plan={standardPlans} onPlanSelect={handleStandardPlanSelect} />
      <Button
        text="Choose Plan"
        onPress={() => handleChoosePlan(selectedStandardPlan, 'Standard')}
      />

      {/* Premium Subscription Plan */}
      {/* <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{ marginBottom: vh * 3, width: '100%', alignSelf: 'center', textAlign: 'center' }}>
        Premium Subscription Plan
      </Text>

      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, marginBottom: vh * 2, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>

      <SubscriptionOptions plan={premiumPlans} onPlanSelect={handlePremiumPlanSelect} />
      <Button
        text="Choose Plan"
        onPress={() => handleChoosePlan(selectedPremiumPlan, 'Premium')}
      /> */}

      {plans.length === 0 && (
        <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1, paddingTop: vh * 10 }}>
          <Text family="PlusJakartaSans" size={16} style={{ textAlign: 'center' }}>
            No subscription plans available at the moment.
          </Text>
        </View>
      )}
    </AppWrapper>
  );
};

export default Subscriptionplan;
