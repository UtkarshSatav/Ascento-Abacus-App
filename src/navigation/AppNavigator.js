import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import ProgramsScreen from '../screens/ProgramsScreen';
import TrainingScreen from '../screens/TrainingScreen';
import CentersScreen from '../screens/CentersScreen';
import MoreScreen from '../screens/MoreScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ContactScreen from '../screens/ContactScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import StudentPortalScreen from '../screens/StudentPortalScreen';

const Stack = createStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="Home"           component={HomeScreen} />
      <Stack.Screen name="Programs"       component={ProgramsScreen} />
      <Stack.Screen name="Training"       component={TrainingScreen} />
      <Stack.Screen name="Centers"        component={CentersScreen} />
      <Stack.Screen name="More"           component={MoreScreen} />
      <Stack.Screen name="Login"          component={LoginScreen} />
      <Stack.Screen name="Register"       component={RegisterScreen} />
      <Stack.Screen name="Contact"        component={ContactScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="StudentPortal"  component={StudentPortalScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
