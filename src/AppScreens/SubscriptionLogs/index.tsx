import { View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import SubscriptionCard from '../../Components/SubscriptionCard';
import Text from '../../Components/Text';
import { styles } from './styles';
import { heightPixel } from '../../Utils/helpers';

const SubscriptionLogs = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <Text size={22} style={styles.headers}>
        Current Subscription
      </Text>
      <SubscriptionCard
        title="Standard Subscription"
        subscriptionType="Monthly"
        subscribedOn="06/01/2025"
        expiresOn="07/01/2025"
        pricePaid="$12"
        discount="$05 on 10 coins"
      />
      <Text size={22} style={styles.headers}>
        Past Subscription
      </Text>
      <View style={{ gap: heightPixel(20) }}>
        <SubscriptionCard expiresOn="" title="Basic Subscription" />
        <SubscriptionCard expiresOn="" title="Basic Subscription" />
      </View>
    </AppWrapper>
  );
};
export default SubscriptionLogs;
