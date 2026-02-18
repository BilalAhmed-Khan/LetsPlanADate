import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import { widthPixel, heightPixel } from '../../Utils/helpers';
import { useState } from 'react';
import { images } from '../../Assets/Images';
import { navigate } from '../../Utils/navigation';
import { useTranslation } from 'react-i18next';

const PlanCard = ({
  title,
  price,
  originalPrice,
  desc,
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

          <Text family="PlusJakartaSans" style={styles.description}>
            {desc}
          </Text>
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

interface SubscriptionOptionsProps {
  plan?: any[];
  onPlanSelect?: (plan: any) => void;
}

const SubscriptionOptions = ({ plan, onPlanSelect }: SubscriptionOptionsProps) => {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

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
    return (
      <View style={styles.container}>
        <PlanCard
          title="Yearly"
          price="$0.00/year"
          desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          selected={selectedPlan === 1}
          onPress={() => handleSelect(1)}
        />
        <PlanCard
          title="Monthly"
          price="$0.00"
          originalPrice="$79.99/month"
          desc="Lorem ipsum dolor sit amet"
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
          desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet."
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
