import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screeens/HomeScreen';
import DetailsScreen from '../screeens/DetailsScreen';
import { COLORS } from '../theme/colors';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.background, elevation: 0, shadowOpacity: 0 },
        headerTintColor: COLORS.textPrimary,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="Cybertron Intel" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} options={({ route }) => ({ title: route.params.name })} />
    </Stack.Navigator>
  );
}