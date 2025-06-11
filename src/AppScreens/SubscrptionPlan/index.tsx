import {View} from 'react-native';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import SubscriptionOptions from '../../Components/PlanCard';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {vh} from '../../Utils/helpers';
import {navigate} from '../../Utils/navigation';
import AppNavigator from '../../Navigation/AppNavigator';

const Subscriptionplan = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '15%'}}>
      <View>
        <Header
          heading="Subscription Plans"
          headingSize={20}
          family="JosefinSans"
          weight="semibold"
        />
      </View>
      <Button
        text="View Subscription Log"
        secondary
        onPress={() => {
          navigate('AppNavigation', {screen: 'SubscriptionLogs'});
        }}
      />

      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{marginBottom: vh * 3, marginLeft: vh}}>
        Basic Subscription Plan
      </Text>

      <Text family="PlusJakartaSans" size={14}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginBottom: vh * 2, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>

      <SubscriptionOptions />
      <Button
        text="Choose Plan"
        onPress={() => {
          navigate('AppNavigation', {screen: 'PaymentDetails'});
        }}
      />

      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{marginBottom: vh * 3, marginLeft: vh}}>
        Standard Subscription Plan
      </Text>

      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginBottom: vh * 2, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>

      <SubscriptionOptions />
      <Button
        text="Choose Plan"
        onPress={() => {
          navigate('AppNavigation', {screen: 'PaymentDetails'});
        }}
      />

      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{marginBottom: vh * 3, marginLeft: vh}}>
        Premium Subscription Plan
      </Text>

      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{marginTop: vh, marginBottom: vh * 2, marginLeft: vh}}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>

      <SubscriptionOptions />
      <Button
        text="Choose Plan"
        onPress={() => {
          navigate('AppNavigation', {screen: 'PaymentDetails'});
        }}
      />
    </AppWrapper>
  );
};

export default Subscriptionplan;
