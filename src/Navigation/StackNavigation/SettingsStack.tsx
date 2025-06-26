import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Setting from '../../AppScreens/Setting';

const Stack = createStackNavigator();

const SettingsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Setting" component={Setting} />
  </Stack.Navigator>
);

export default SettingsStack; 