import { View, Image } from 'react-native';
import { styles } from './styles';
import Text from '../Text';
import Row from '../Row';
import { images } from '../../Assets/Images';
import { heightPixel, widthPixel } from '../../Utils/helpers';

type SubscriptionCardProps = {
  title?: string;
  subscriptionType?: string;
  subscribedOn?: string;
  expiresOn?: string;
  pricePaid?: string;
  discount?: string;
};

const SubscriptionCard = ({
  title = 'Standard Subscription',
  subscriptionType = 'Monthly',
  subscribedOn = 'mm/dd/yyyy',
  expiresOn = 'mm/dd/yyyy',
  pricePaid = '$12',
  discount = '$05 on 10 coins',
}: SubscriptionCardProps) => {
  return (
    <View style={styles.container}>
      <Text size={18} weight="semibold" style={styles.mainText}>
        {title}
      </Text>
      <Row justify="space-between" align='center' style={{ flexWrap: "wrap" }}>
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>Subscription Type:</Text>
          <Text style={styles.value}>{subscriptionType}</Text>
        </View>
        {expiresOn && (
          <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
            <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>Expires On:</Text>
            <Text style={styles.value}>{expiresOn}</Text>
          </View>
        )}
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>Price Paid:</Text>
          <Text style={styles.value}>{pricePaid}</Text>
        </View>
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>Subscribed On:</Text>
          <Text style={styles.value}>{subscribedOn}</Text>
        </View>
        <View style={{ width: "45%", marginBottom: heightPixel(10) }}>
          <Text style={styles.label} family='PlusJakartaSans' weight='semibold'>
            Discount:
          </Text>
          <Row align='center' style={{ marginVertical: 0, gap: widthPixel(5) }}>
            <Text style={styles.value}>{discount}</Text>
            <Image source={images.icons.coins} style={styles.coinIcon} />
          </Row>
        </View>
      </Row>
    </View>
  );
};

export default SubscriptionCard;
