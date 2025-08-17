import React, { useState, useEffect } from 'react';
import { Platform, StatusBar as RNStatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider } from './src/context/ThemeContext';
import { RootStackParamList } from './src/types';
import { MentorListScreen } from './src/screens/MentorListScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { BookingFormScreen } from './src/screens/BookingFormScreen';
import { ConfirmationScreen } from './src/screens/ConfirmationScreen';
import { BookedSessionsScreen } from './src/screens/BookedSessionsScreen';
import { SessionDetailsScreen } from './src/screens/SessionDetailsScreen';
import { SplashScreen } from './src/components/SplashScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app initialization
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="MentorList"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="MentorList" component={MentorListScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="BookingForm" component={BookingFormScreen} />
        <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
        <Stack.Screen name="BookedSessions" component={BookedSessionsScreen} />
        <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  // Set proper status bar height for Android
  if (Platform.OS === 'android') {
    RNStatusBar.setTranslucent(true);
    RNStatusBar.setBackgroundColor('transparent');
  }
  
  return (
    <ThemeProvider>
      <AppContent />
      <StatusBar style="auto" translucent={true} />
    </ThemeProvider>
  );
}
