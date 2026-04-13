import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import { widthPixel, heightPixel } from '../../Utils/helpers';
import { useState } from 'react';
import { images } from '../../Assets/Images';
import { useTranslation } from 'react-i18next';
import { colors } from '../../Utils/color';

const PlanCard = ({
  title,
  price,
  originalPrice,
  desc,
  features,
  selected,
  onPress,
}: any) => {
  const { t } = useTranslation('common');
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.card,
        selected ? styles.selectedCard : styles.unselectedCard,
      ]}
      onPress={onPress}>
      <Row style={{ width: "100%", marginVertical: 0 }}>
        <View style={{ width: "10%", alignItems: "center", height: "100%" }}>
          <View style={[styles.circle, selected && styles.checkedCircle]}>
            {selected && (
              <Image
                source={images.icons.correct}
                style={styles.checkmarkIcon}
                resizeMode="contain"
              />
            )}
          </View>
        </View>
        <View style={{ width: "90%", paddingLeft: widthPixel(5) }}>
          <Text size={20} weight='bold' style={styles.title}>
            {title}
          </Text>

          {features?.length ? (
            features.map((line: string, i: number) => (
              <Row
                key={i}
                style={{
                  gap: widthPixel(10),
                  alignItems: 'flex-start',
                  marginTop: i === 0 ? heightPixel(4) : heightPixel(6),
                  width: '100%',
                }}>
                <View
                  style={{
                    height: heightPixel(6),
                    width: heightPixel(6),
                    borderRadius: heightPixel(4),
                    backgroundColor: colors.black,
                    marginTop: heightPixel(7),
                  }}
                />
                <Text
                  family="PlusJakartaSans"
                  style={[styles.description, styles.featureText]}>
                  {line}
                </Text>
              </Row>
            ))
          ) : desc ? (
            <Text family="PlusJakartaSans" style={styles.description}>
              {desc}
            </Text>
          ) : null}
          <Row style={{ alignItems: 'center', marginVertical: heightPixel(0) }}>
            <Text size={16} weight='bold' style={styles.price}>{price}</Text>
            {!!originalPrice && (
              <Text style={styles.originalPrice}>{originalPrice}</Text>
            )}
            <Text style={styles.free}> Free</Text>
          </Row>

          <Row style={{ alignItems: 'center', marginTop: heightPixel(4) }}>
            <Text style={styles.bonus} weight='bold'>
              {t('subscription.planCard.bonus')}
            </Text>
            <Image source={images.icons.coins} style={styles.coins} />
          </Row>


        </View>
      </Row>
    </TouchableOpacity >
  );
};

const PLAN_FEATURE_KEYS: Record<'standard' | 'premium', string[]> = {
  standard: [
    'subscription.plans.standard.feature1',
    'subscription.plans.standard.feature2',
    'subscription.plans.standard.feature3',
  ],
  premium: [
    'subscription.plans.premium.feature1',
    'subscription.plans.premium.feature2',
    'subscription.plans.premium.feature3',
  ],
};

interface SubscriptionOptionsProps {
  plan?: any[];
  onPlanSelect?: (plan: any) => void;
  planTier: 'standard' | 'premium';
}

const SubscriptionOptions = ({
  plan,
  onPlanSelect,
  planTier,
}: SubscriptionOptionsProps) => {
  const { t } = useTranslation('common');
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  const tierFeatures = PLAN_FEATURE_KEYS[planTier].map((key) => t(key));

  function handleSelect(planId: number) {
    setSelectedPlan(planId);
  }

  function handlePlanSelection(planItem: any) {
    setSelectedPlan(planItem.id);
    console.log('Selected plan:', planItem);

    // Notify parent component about plan selection
    if (onPlanSelect) {
      onPlanSelect(planItem);
    }
  }

  // If no plan data, show default options
  if (!plan || plan.length === 0) {
    const placeholderFeatures = [t('subscription.planCard.placeholderLine')];
    return (
      <View style={styles.container}>
        <PlanCard
          title={t('subscription.planCard.fallbackYearly')}
          price="$0.00/year"
          features={placeholderFeatures}
          selected={selectedPlan === 1}
          onPress={() => handleSelect(1)}
        />
        <PlanCard
          title={t('subscription.planCard.fallbackMonthly')}
          price="$0.00"
          originalPrice="$79.99/month"
          features={placeholderFeatures}
          selected={selectedPlan === 2}
          onPress={() => handleSelect(2)}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {plan.map((planItem: any, index: number) => (
        <PlanCard
          key={planItem.id || index}
          title={planItem.name}
          price={`$${planItem.price}/${planItem.interval}`}
          features={tierFeatures}
          selected={selectedPlan === planItem.id}
          onPress={() => handlePlanSelection(planItem)}
        />
      ))}
    </View>
  );
};

export default SubscriptionOptions;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: heightPixel(8),
    width: "100%"
  },
  card: {
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    borderRadius: widthPixel(12),
    width: "100%",
    padding: widthPixel(16),
    marginBottom: heightPixel(16),
  },
  selectedCard: {
    backgroundColor: '#F0FAFF',
  },
  unselectedCard: {
    backgroundColor: 'transparent',
  },
  coins: {
    width: widthPixel(16),
    height: widthPixel(16),
    resizeMode: 'contain',
    marginLeft: widthPixel(6),
    tintColor: '#FFD700',
  },
  circle: {
    width: widthPixel(20),
    height: widthPixel(20),
    borderRadius: widthPixel(10),
    borderWidth: 2,
    borderColor: '#5494DA',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: heightPixel(4)
  },
  checkedCircle: {
    backgroundColor: '#5494DA',
  },
  checkmarkIcon: {
    width: widthPixel(10),
    height: widthPixel(10),
    tintColor: 'white',
  },
  title: {
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
  },
  description: {
    color: '#666',
    fontSize: 14,
    marginTop: heightPixel(4),
    lineHeight: 20,
  },
  featureText: {
    flex: 1,
    marginTop: 0,
  },
  price: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: '#1B9EF6',
    marginLeft: widthPixel(6),
    fontSize: 13,
  },
  free: {
    color: '#FF6B35',
    marginLeft: widthPixel(8),
    fontSize: 14,
    fontWeight: '500',
  },
  bonus: {
    color: '#5494DA',
    fontSize: 12,
    marginTop: heightPixel(4),
    fontWeight: 'bold',
  },
});
