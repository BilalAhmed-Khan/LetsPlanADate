import {View, Image} from 'react-native';
import {styles} from './styles';
import Text from '../Text';
import Row from '../Row';
import {images} from '../../Assets/Images';
import {heightPixel} from '../../Utils/helpers';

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
      <Row justify="space-between">
        <View>
          <Text style={styles.label}>Subscription Type:</Text>
          <Text style={styles.value}>{subscriptionType}</Text>
          {expiresOn && (
            <View style={{marginTop: 10}}>
              <Text style={styles.label}>Expires On:</Text>
              <Text style={styles.value}>{expiresOn}</Text>
            </View>
          )}
          <View style={{marginTop: 10}}>
            <Text style={styles.label}>Price Paid:</Text>
            <Text style={styles.value}>{pricePaid}</Text>
          </View>
        </View>

        <View style={{marginTop: heightPixel(10)}}>
          <Text style={styles.label}>Subscribed On:</Text>
          <Text style={styles.value}>{subscribedOn}</Text>
          <Text style={[styles.label, {marginTop: heightPixel(10)}]}>
            Discount:
          </Text>
          <Row>
            <Text style={styles.value}>{discount}</Text>
            <Image source={images.icons.coins} style={styles.coinIcon} />
          </Row>
        </View>
      </Row>
    </View>
  );
};

export default SubscriptionCard;
