import React from 'react';
import {FlatList, View} from 'react-native';
import CoinsCard from '../../Components/CoinsCard';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';

const coinData = [
  {id: '1', text: '50 Coins', buttonText: 'Buy $ 6.99'},
  {id: '2', text: '100 Coins', buttonText: 'Buy $ 12.99'},
  {id: '3', text: '200 Coins', buttonText: 'Buy $ 22.99'},
];

const CoinsStore = () => {
  return (
    <AppWrapper scroll={false} contentContainerStyle={{marginTop: '15%'}}>
      <Header
        heading="Coin Store"
        family="JosefinSans"
        weight="semibold"
        headingSize={20}
      />
      <FlatList
        data={coinData}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <CoinsCard text={item.text} buttontext={item.buttonText} />
        )}
        contentContainerStyle={{paddingBottom: 20}}
        showsVerticalScrollIndicator={false}
      />
    </AppWrapper>
  );
};

export default CoinsStore;
