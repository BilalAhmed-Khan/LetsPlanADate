import { View, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Text from '../../Components/Text';
import Row from '../../Components/Row';
import { widthPixel, heightPixel } from '../../Utils/helpers';
import { useState } from 'react';
import { images } from '../../Assets/Images';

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

          <Row>
            <Text style={styles.bonus} weight='bold'>Get $20 on 10 coins</Text>
            <Image source={images.icons.coins} style={styles.coins} />
          </Row>

        </View>
      </Row>
    </TouchableOpacity >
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
        desc="Lorem ipsum dolor sit amet,"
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
    width: "100%"
  },
  card: {
    borderWidth: 1.5,
    borderColor: '#1B9EF6',
    borderRadius: widthPixel(12),
    width: "100%",
    padding: widthPixel(8),
  },
  selectedCard: {
    backgroundColor: '#F0FAFF',
  },
  unselectedCard: {
    backgroundColor: 'transparent',
  },
  coins: {
    width: widthPixel(17),
    height: widthPixel(17),
    resizeMode: 'contain',
    alignSelf: 'flex-end',
    marginLeft: widthPixel(8)
  },
  circle: {
    width: widthPixel(18),
    height: widthPixel(18),
    borderRadius: widthPixel(9),
    borderWidth: 1.5,
    borderColor: '#5494DA',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: heightPixel(8)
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
  },
  description: {
    // color: '#444',
    // fontSize: 14,
    marginTop: heightPixel(2),
  },
  price: {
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
    // marginTop: heightPixel(8),
    fontSize: 12,
    marginTop: heightPixel(4)
  },
});
