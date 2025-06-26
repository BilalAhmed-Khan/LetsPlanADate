import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MyProfile from '../../AppScreens/MyProfile';

const Stack = createStackNavigator();

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MyProfile" component={MyProfile} />
  </Stack.Navigator>
);

export default ProfileStack; 