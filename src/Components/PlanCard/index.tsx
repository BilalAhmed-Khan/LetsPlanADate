import {View, TouchableOpacity, StyleSheet, Image} from 'react-native';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import {widthPixel, heightPixel} from '../../Utils/helpers';
import {useState} from 'react';
import {images} from '../../Assets/Images';

const PlanCard = ({
  title,
  price,
  originalPrice,
  desc,
  selected,
  onPress,
}: any) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.card,
        selected ? styles.selectedCard : styles.unselectedCard,
      ]}
      onPress={onPress}>
      <Row
        style={{justifyContent: 'space-between', marginBottom: heightPixel(6)}}>
        <Row style={{alignItems: 'center'}}>
          <View style={[styles.circle, selected && styles.checkedCircle]}>
            {selected && (
              <Image
                source={images.icons.correct}
                style={styles.checkmarkIcon}
                resizeMode="contain"
              />
            )}
          </View>
          <Text family="JosefinSans" style={styles.title}>
            {title}
          </Text>
        </Row>
      </Row>

      <Text family="PlusJakartaSans" style={styles.description}>
        {desc}
      </Text>

      <Row style={{alignItems: 'center', marginTop: heightPixel(4)}}>
        <Text style={styles.price}>{price}</Text>
        {!!originalPrice && (
          <Text style={styles.originalPrice}>{originalPrice}</Text>
        )}
        <Text style={styles.free}> Free</Text>
      </Row>

      <Text style={styles.bonus}>Get $20 on 10 coins 🪙</Text>
    </TouchableOpacity>
  );
};

const SubscriptionOptions = () => {
  const [selected, setSelected] = useState<'yearly' | 'monthly' | null>(null);

  function handleSelect(option: 'yearly' | 'monthly') {
    setSelected(option);
  }

  return (
    <View style={styles.container}>
      <PlanCard
        title="Yearly"
        price="$0.00/year"
        desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        selected={selected === 'yearly'}
        onPress={() => handleSelect('yearly')}
      />
      <PlanCard
        title="Monthly"
        price="$0.00"
        originalPrice="$79.99/month"
        desc="Lorem ipsum dolor sit amet"
        selected={selected === 'monthly'}
        onPress={() => handleSelect('monthly')}
      />
    </View>
  );
};

export default SubscriptionOptions;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: heightPixel(16),
  },
  card: {
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    borderRadius: widthPixel(12),
    width: widthPixel(340),
    padding: widthPixel(16),
  },
  selectedCard: {
    backgroundColor: '#F0FAFF',
  },
  unselectedCard: {
    backgroundColor: 'transparent',
  },
  circle: {
    width: widthPixel(18),
    height: widthPixel(18),
    borderRadius: widthPixel(9),
    borderWidth: 1.5,
    borderColor: '#5494DA',
    marginRight: widthPixel(10),
    justifyContent: 'center',
    alignItems: 'center',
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
    fontWeight: 'bold',
    fontSize: 20,
    color: '#000',
  },
  description: {
    color: '#444',
    fontSize: 14,
    marginTop: heightPixel(2),
  },
  price: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    color: '#1B9EF6',
    marginLeft: widthPixel(6),
    fontSize: 13,
  },
  free: {
    color: 'orange',
    marginLeft: widthPixel(6),
    fontSize: 13,
  },
  bonus: {
    color: '#5494DA',
    marginTop: heightPixel(8),
    fontSize: 12,
  },
});
