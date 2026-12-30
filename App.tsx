
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  NavigationContainer,
  DarkTheme,
} from '@react-navigation/native';

import AppNavigator from './src/navigation/AppNavigator';
import {getAccessToken, removeAccessToken} from './src/services/authStorage';
import {getUserProfile} from './src/services/profileService';

type InitialRoute = 'Welcome' | 'UserDashboard';

const App = () => {
  const [initialRoute, setInitialRoute] =
    useState<InitialRoute | null>(null);

  useEffect(() => {
    const checkLoginSession = async () => {
      try {
        const accessToken = await getAccessToken();

        if (!accessToken) {
          setInitialRoute('Welcome');
          return;
        }

        // Validate the saved login token with the backend.
        await getUserProfile();

        setInitialRoute('UserDashboard');
      } catch (error) {
        // Invalid or expired token: clear the old session.
        await removeAccessToken();
        setInitialRoute('Welcome');
      }
    };

    checkLoginSession();
  }, []);

  if (initialRoute === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#B7F34B" />
        <Text style={styles.loadingText}>
          Checking your login...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer theme={DarkTheme}>
      <AppNavigator initialRoute={initialRoute} />
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#111813',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 15,
  },
});
