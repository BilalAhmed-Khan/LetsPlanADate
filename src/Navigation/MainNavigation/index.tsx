import {createStackNavigator} from '@react-navigation/stack';
import {FC} from 'react';
import AuthNavigator from '../AuthNavigator';
import {GeneralParamList, GeneralScreenProps} from '../../Interfaces';
import AppNavigator from '../AppNavigator';

const Stack = createStackNavigator<GeneralParamList>();

const MainNavigator: FC<GeneralScreenProps<'MainNavigator'>> = ({}) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="AuthNavigator" component={AuthNavigator} />
      <Stack.Screen name="AppNavigation" component={AppNavigator} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
