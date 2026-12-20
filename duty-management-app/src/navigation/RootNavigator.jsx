import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/auth/LoginScreen';
import AdminNavigator from './AdminNavigator';
import EmployeeNavigator from './EmployeeNavigator';
import PrivacyPolicyScreen from '../screens/legal/PrivacyPolicyScreen';
import TermsScreen from '../screens/legal/TermsScreen';
import DeleteAccountScreen from '../screens/legal/DeleteAccountScreen';
import SupportScreen from '../screens/legal/SupportScreen';
import LoadingIndicator from '../components/LoadingIndicator';
import { COLORS } from '../constants/theme';

const Stack = createNativeStackNavigator();

const AuthLoadingScreen = () => (
  <View style={styles.loadingContainer}>
    <LoadingIndicator message="Starting Work Manager..." />
  </View>
);

export const RootNavigator = () => {
  const { isAuthenticated, isAdmin, isEmployee, isLoading } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      {isLoading ? (
        <Stack.Screen name="AuthLoading" component={AuthLoadingScreen} />
      ) : !isAuthenticated ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : isAdmin ? (
        <Stack.Screen name="AdminRoot" component={AdminNavigator} />
      ) : isEmployee ? (
        <Stack.Screen name="EmployeeRoot" component={EmployeeNavigator} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
      {/* Public & shared legal pages accessible with or without authentication */}
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
      <Stack.Screen name="Terms" component={TermsScreen} />
      <Stack.Screen name="DeleteAccount" component={DeleteAccountScreen} />
      <Stack.Screen name="Support" component={SupportScreen} />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});

export default RootNavigator;
