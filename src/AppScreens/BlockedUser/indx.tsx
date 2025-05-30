import BlockedUserTable from '../../Components/BlockedUserTable';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';

const BlockedUser = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '10%'}} scroll>
      <Header heading="Blocked Users" headingSize={20} />
      <BlockedUserTable />
    </AppWrapper>
  );
};
export default BlockedUser;
