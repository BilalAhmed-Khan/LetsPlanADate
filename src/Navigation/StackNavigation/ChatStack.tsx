import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ChatScreen from '../../AppScreens/ChatScreen';
import ChatIntroduction from '../../AppScreens/ChatIntroduction';

const Stack = createStackNavigator();

const ChatStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
   <Stack.Screen name="ChatIntroduction" component={ChatIntroduction} />
    <Stack.Screen name="ChatScreen" component={ChatScreen} />
  
  </Stack.Navigator>
);

export default ChatStack; 