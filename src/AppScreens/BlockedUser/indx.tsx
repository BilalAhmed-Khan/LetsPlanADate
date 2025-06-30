import {View} from 'react-native';
import BlockedUserTable from '../../Components/BlockedUserTable';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';

const BlockedUser = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '10%'}} scroll>
      <View>
      </View>
      <BlockedUserTable />
    </AppWrapper>
  );
};
export default BlockedUser;
