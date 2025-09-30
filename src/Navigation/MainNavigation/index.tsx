import { createStackNavigator } from '@react-navigation/stack';
import { FC } from 'react';
import AuthNavigator from '../AuthNavigator';
import { GeneralParamList, GeneralScreenProps } from '../../Interfaces';
import AppNavigator from '../AppNavigator';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectLoggedIn } from '../../Redux/Slice/AuthSlice';

const Stack = createStackNavigator<GeneralParamList>();

const MainNavigator: FC<GeneralScreenProps<'MainNavigator'>> = ({ }) => {
  const isLoggedIn = useAppSelector(selectLoggedIn)
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      {isLoggedIn ? (
        <Stack.Screen name="AppNavigation" component={AppNavigator} />
      ) : (
        <Stack.Screen name="AuthNavigator" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default MainNavigator;
