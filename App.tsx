import {useEffect} from 'react';
import BootSplash from 'react-native-bootsplash';

function App() {
  useEffect(() => {
    BootSplash.hide({fade: true});
  }, []);
  return <></>;
}

export default App;
