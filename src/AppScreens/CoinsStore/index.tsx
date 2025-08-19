import React from 'react';
import { FlatList, View } from 'react-native';
import CoinsCard from '../../Components/CoinsCard';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { navigate } from '../../Utils/navigation';

const coinData = [
  { id: '1', text: '50 Coins', buttonText: 'Buy $ 6.99' },
  { id: '2', text: '100 Coins', buttonText: 'Buy $ 12.99' },
  { id: '3', text: '200 Coins', buttonText: 'Buy $ 22.99' },
  { id: '4', text: '300 Coins', buttonText: 'Buy $ 49.99' },
  { id: '5', text: '1000 Coins', buttonText: 'Buy $ 99.99' },
  { id: '6', text: '2000 Coins', buttonText: 'Buy $ 199.99' },
  { id: '7', text: '5000 Coins', buttonText: 'Buy $ 499.99' },
  { id: '8', text: '10000 Coins', buttonText: 'Buy $ 999.99' },

];

const CoinsStore = () => {
  return (
    <AppWrapper scroll={false} contentContainerStyle={{ marginTop: '2%' }}>

      <FlatList
        data={coinData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CoinsCard
            text={item.text}
            buttontext={item.buttonText}
            // onPress={() => navigate('PaymentDetails', { coins: item.text })}
            onPress={() => navigate('PaymentDetails')}

          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </AppWrapper>
  );
};

export default CoinsStore;
