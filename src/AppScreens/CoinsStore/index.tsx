import React from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import CoinsCard from '../../Components/CoinsCard';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { navigate } from '../../Utils/navigation';
import { useGetCoinPackagesQuery } from '../../Redux/Apis/User';

const CoinsStore = () => {
  const { data, isLoading, isError, refetch } = useGetCoinPackagesQuery();
  const list = React.useMemo(() => {
    const arr = data?.data ?? [];
    return arr.map((p: any) => ({
      id: String(p.id),
      packageId: p.id,
      name: p.name,
      text: `${p.name}`,
      price: parseFloat(p.price),
      buttonText: `Buy $ ${p.price}`,
      stripe_price_id: p.stripe_price_id,
      coins: p.coins,
    }));
  }, [data]);
  return (
    <AppWrapper scroll={false} contentContainerStyle={{ marginTop: '2%' }}>
      {isLoading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', height: 300 }}>
          <ActivityIndicator />
        </View>
      ) : isError ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', height: 300 }}>
          <View><CoinsCard text={'Error loading coin packages'} buttontext={''} onPress={() => {}} /></View>
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <CoinsCard
              text={item.text}
              buttontext={item.buttonText}
              onPress={() =>
                navigate('AppNavigation', {
                  screen: 'PaymentDetails',
                  params: {
                    coin_package_id: item.packageId,
                    coins: item.coins,
                    price: item.price,
                    name: item.name,
                  },
                })
              }
            />
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </AppWrapper>
  );
};

export default CoinsStore;
