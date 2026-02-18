import React, {useMemo} from 'react';
import {View, FlatList} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import PaymentCard from '../../Components/Paymentcard';
import {heightPixel} from '../../Utils/helpers';
import {navigate} from '../../Utils/navigation';
import {useTranslation} from 'react-i18next';

const HelpCenter = () => {
  const {t} = useTranslation('auth');

  const helpCenterData = useMemo(
    () => [
      {id: 'contactUs', txt: t('helpCenter.contactUs'), route: 'ContactUs'},
      {id: 'termsOfUse', txt: t('helpCenter.termsOfUse'), route: 'TermOfUse'},
      {id: 'faqs', txt: t('helpCenter.faqs'), route: 'Faqs'},
      {
        id: 'privacyPolicy',
        txt: t('helpCenter.privacyPolicy'),
        route: 'PrivacyPolicy',
      },
      {id: 'aboutUs', txt: t('helpCenter.aboutUs'), route: 'AboutUs'},
    ],
    [t],
  );

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}}>
      <View style={{marginTop: heightPixel(20), width: '100%'}}>
        <FlatList
          data={helpCenterData}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <PaymentCard
              txt={item.txt}
              onPress={() => navigate(item.route)}
            />
          )}
        />
      </View>
    </AppWrapper>
  );
};
export default HelpCenter;
