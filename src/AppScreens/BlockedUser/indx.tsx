import {View} from 'react-native';
import BlockedUserTable from '../../Components/BlockedUserTable';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';

const BlockedUser = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '10%'}} scroll>
      <View>
        <Header heading="Blocked Users" headingSize={20} showMenu={true} />
      </View>
      <BlockedUserTable />
    </AppWrapper>
  );
};
export default BlockedUser;
