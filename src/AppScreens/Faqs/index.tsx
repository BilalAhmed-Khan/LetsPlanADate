import React, {useMemo} from 'react';
import {FlatList} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import FaqCard from '../../Components/FaqCard';
import {useTranslation} from 'react-i18next';

const Faqs = () => {
  const {t} = useTranslation('auth');

  const data = useMemo(
    () =>
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(id => ({
        id,
        Question: t(`faqs.q${id}.question`),
        Ans: t(`faqs.q${id}.ans`),
      })),
    [t],
  );

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}}>
  
      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <FaqCard
            Ans={item.Ans}
            Question={item.Question}
          />
        )}
      />
    </AppWrapper>
  );
};
export default Faqs;
