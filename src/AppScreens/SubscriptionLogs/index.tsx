import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import SubscriptionCard from '../../Components/SubscriptionCard';
import Text from '../../Components/Text';
import {styles} from './styles';

const SubscriptionLogs = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '15%'}}>
      <View>
        <Header
          heading="Subscription Logs"
          family="JosefinSans"
          weight="semibold"
          headingSize={20}
        />
      </View>
      <Text family="JosefinSans" size={22} style={styles.headers}>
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
      <Text family="JosefinSans" size={22} style={styles.headers}>
        Past Subscription
      </Text>
      <SubscriptionCard expiresOn="" title="Basic Subscription" />
      <SubscriptionCard expiresOn="" title="Basic Subscription" />
    </AppWrapper>
  );
};
export default SubscriptionLogs;
