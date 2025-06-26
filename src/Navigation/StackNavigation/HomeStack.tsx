import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomePage from '../../AppScreens/HomePage';

const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomePage" component={HomePage} />
  </Stack.Navigator>
);

export default HomeStack; 