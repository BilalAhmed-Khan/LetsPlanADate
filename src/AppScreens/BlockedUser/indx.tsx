import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import BlockedUserTable from '../../Components/BlockedUserTable';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';

const BlockedUser = () => {
  const {t} = useTranslation('common');

  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
      <Header
        heading={t('blockedUser.heading')}
        subheading=""
        headingSize={28}
      />
      <BlockedUserTable />
    </AppWrapper>
  );
};

export default BlockedUser;
