import Button from '../../Components/Button';
import Header from '../../Components/Header';
import SubscriptionOptions from '../../Components/PlanCard';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {vh} from '../../Utils/helpers';

const Subscriptionplan = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '15%'}}>
      <Header
        heading="Subscription Plans"
        headingSize={20}
        family="JosefinSans"
        weight="semibold"
      />

      <Button text="View Subscription Log" secondary onPress={() => {}} />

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
      <Button text="Choose Plan" onPress={() => {}} />
      <Header
        heading="Standard Subscription Plan"
        headingSize={20}
        family="JosefinSans"
        weight="semibold"
      />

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
      <Button text="Choose Plan" onPress={() => {}} />

      <Header
        heading="Premium Subscription Plan"
        headingSize={20}
        family="JosefinSans"
        weight="semibold"
      />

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
      <Button text="Choose Plan" onPress={() => {}} />
    </AppWrapper>
  );
};

export default Subscriptionplan;
