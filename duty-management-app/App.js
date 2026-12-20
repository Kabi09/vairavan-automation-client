import './src/utils/alertPolyfill';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import { NotificationProvider } from './src/context/NotificationContext';
import { DataProvider } from './src/context/DataContext';
import RootNavigator from './src/navigation/RootNavigator';
import { LEGAL_META, LEGAL_PATHS, PATH_TO_LEGAL_ROUTE } from './src/constants/legalConfig';

// Domain-independent deep linking for public legal & support pages
const linking = {
  prefixes: [],
  config: {
    screens: {
      PrivacyPolicy: 'privacy-policy',
      Terms: 'terms',
      DeleteAccount: 'delete-account',
      Support: 'support',
    },
  },
  getStateFromPath: (path) => {
    if (!path) return undefined;
    const normalized = path.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
    const routeName = PATH_TO_LEGAL_ROUTE[normalized];
    if (routeName) {
      return {
        routes: [{ name: routeName }],
      };
    }
    return undefined;
  },
  getPathFromState: (state) => {
    const topRoute = state?.routes?.[state.index ?? state.routes.length - 1];
    if (topRoute && LEGAL_PATHS[topRoute.name]) {
      return LEGAL_PATHS[topRoute.name];
    }
    return '/';
  },
};

const ROUTE_TITLES = {
  PrivacyPolicy: `Privacy Policy — ${LEGAL_META.appName}`,
  Terms: `Terms & Conditions — ${LEGAL_META.appName}`,
  DeleteAccount: `Account & Data Deletion — ${LEGAL_META.appName}`,
  Support: `Support — ${LEGAL_META.appName}`,
};

const documentTitle = {
  formatter: (_options, route) =>
    (route?.name && ROUTE_TITLES[route.name]) || `${LEGAL_META.appName} — Duty Management System`,
};

export default function App() {
  const navigationRef = useNavigationContainerRef();

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor="#F8FAFC" />
      <AuthProvider>
        <DataProvider>
          <NotificationProvider navigationRef={navigationRef}>
            <NavigationContainer
              ref={navigationRef}
              linking={linking}
              documentTitle={documentTitle}
            >
              <RootNavigator />
            </NavigationContainer>
          </NotificationProvider>
        </DataProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
