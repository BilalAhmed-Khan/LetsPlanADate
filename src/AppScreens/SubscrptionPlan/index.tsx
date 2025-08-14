import { View } from 'react-native';
import Button from '../../Components/Button';
import Header from '../../Components/Header';
import SubscriptionOptions from '../../Components/PlanCard';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel, vh, widthPixel } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';
import AppNavigator from '../../Navigation/AppNavigator';
import { colors } from '../../Utils/color';
import Row from '../../Components/Row';

const Subscriptionplan = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>

      <Button
        text="View Subscription Log"
        secondary
        onPress={() => {
          navigate('AppNavigation', { screen: 'SubscriptionLogs' });
        }}
      />

      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{ marginBottom: heightPixel(10), width: '100%', alignSelf: 'center', textAlign: 'center' }}>
        Basic Subscription Plan
      </Text>
      <View style={{ width: "95%" }}>
        <Row style={{ gap: widthPixel(10) }}>
          <View style={{ height: heightPixel(6), width: heightPixel(6), borderRadius: heightPixel(4), backgroundColor: colors.black }} />
          <Text family="PlusJakartaSans" size={14}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            euismod.
          </Text>
        </Row>
        <Row style={{ gap: widthPixel(10) }}>
          <View style={{ height: heightPixel(6), width: heightPixel(6), borderRadius: heightPixel(4), backgroundColor: colors.black }} />
          <Text family="PlusJakartaSans" size={14}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            euismod.
          </Text>
        </Row>
        <Row style={{ gap: widthPixel(10) }}>
          <View style={{ height: heightPixel(6), width: heightPixel(6), borderRadius: heightPixel(4), backgroundColor: colors.black }} />
          <Text family="PlusJakartaSans" size={14}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
            euismod.
          </Text>
        </Row>
      </View>
      <SubscriptionOptions />
      <Button
        text="Choose Plan"
        onPress={() => {
          navigate('AppNavigation', { screen: 'PaymentDetails' });
        }}
      />

      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{ marginBottom: vh * 3, width: '100%', alignSelf: 'center', textAlign: 'center' }}>
        Standard Subscription Plan
      </Text>

      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, marginBottom: vh * 2, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>

      <SubscriptionOptions />
      <Button
        text="Choose Plan"
        onPress={() => {
          navigate('AppNavigation', { screen: 'PaymentDetails' });
        }}
      />

      <Text
        size={20}
        family="JosefinSans"
        weight="semibold"
        style={{ marginBottom: vh * 3, width: '100%', alignSelf: 'center', textAlign: 'center' }}>
        Premium Subscription Plan
      </Text>

      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>
      <Text
        family="PlusJakartaSans"
        size={14}
        style={{ marginTop: vh, marginBottom: vh * 2, width: '95%' }}>
        • Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
        euismod.
      </Text>

      <SubscriptionOptions />
      <Button
        text="Choose Plan"
        onPress={() => {
          navigate('AppNavigation', { screen: 'PaymentDetails' });
        }}
      />
    </AppWrapper>
  );
};

export default Subscriptionplan;
