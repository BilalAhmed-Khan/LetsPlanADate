import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import CoinsCard from '../../Components/CoinsCard';
import Button from '../../Components/Button';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {navigate} from '../../Utils/navigation';
import {useGetCoinPackagesQuery} from '../../Redux/Apis/User';
import {heightPixel} from '../../Utils/helpers';

const goToGiftScreen = () => navigate('AppNavigation', {screen: 'MyPurchase'});

const CoinsStore = () => {
  const {t} = useTranslation('common');
  const {data, isLoading, isError} = useGetCoinPackagesQuery();
  const list = React.useMemo(() => {
    const arr = data?.data ?? [];
    return arr.map((p: any) => ({
      id: String(p.id),
      packageId: p.id,
      name: p.name,
      text: `${p.name}`,
      price: parseFloat(p.price),
      buttonText: t('coinsStore.buyButton', {price: p.price}),
      stripe_price_id: p.stripe_price_id,
      coins: p.coins,
    }));
  }, [data, t]);

  return (
    <AppWrapper scroll contentContainerStyle={styles.content}>
      {/* Card: content + two buttons side by side */}
      <View style={styles.cardBox}>
        <Text
          family="JosefinSans"
          weight="bold"
          size={18}
          style={styles.headline}>
          {t('coinsStore.headline')}
        </Text>
        <Text family="PlusJakartaSans" size={14} style={styles.subtext}>
          {t('coinsStore.subtext')}
        </Text>
        {/* <View style={styles.buttonsRow}>
          <Button
            text="Buy Greeting Cards"
            onPress={goToGiftScreen}
            style={styles.btnHalf}
          />
          <Button
            text="Buy Gifts"
            onPress={goToGiftScreen}
            style={styles.btnHalf}
          />
        </View> */}
      </View>

      {/* Coins list below the card */}
      {isLoading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator />
        </View>
      ) : isError ? (
        <CoinsCard
          text={t('coinsStore.errorLoading')}
          buttontext=""
          onPress={() => {}}
        />
      ) : (
        list.map(
          (item: {
            id: string;
            text: string;
            buttonText: string;
            packageId: number;
            name: string;
            price: number;
          }) => (
            <CoinsCard
              key={item.id}
              text={item.text}
              buttontext={item.buttonText}
              onPress={() =>
                navigate('AppNavigation', {
                  screen: 'CoinPaymentDetails',
                  params: {
                    coin_package_id: item.packageId,
                    name: item.name,
                    price: item.price,
                  },
                })
              }
            />
          ),
        )
      )}
    </AppWrapper>
  );
};

const styles = StyleSheet.create({
  content: {
    marginTop: '2%',
  },
  cardBox: {
    alignSelf: 'stretch',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8ECF1',
    padding: heightPixel(16),
    marginBottom: heightPixel(20),
  },
  headline: {
    marginBottom: heightPixel(8),
  },
  subtext: {
    marginBottom: heightPixel(16),
    lineHeight: heightPixel(20),
  },
  buttonsRow: {
    flexDirection: 'column',
    alignSelf: 'stretch',
  },
  btnHalf: {
    flex: 1,
    marginBottom: heightPixel(1),
  },
  loadingWrap: {
    padding: heightPixel(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CoinsStore;
