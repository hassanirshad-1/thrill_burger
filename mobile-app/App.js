import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { CartProvider } from './src/context/CartContext';
import { AuthProvider as RealAuthProvider } from './src/context/AuthContext';
import { FavoritesProvider } from './src/context/FavoritesContext';
import RootNavigator from './src/navigation/RootNavigator';
import WelcomeScreen from './src/screens/WelcomeScreen';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RealAuthProvider>
          <CartProvider>
            <FavoritesProvider>
              <StatusBar style="light" />
              {showWelcome ? (
                <WelcomeScreen onFinish={() => setShowWelcome(false)} />
              ) : (
                <RootNavigator />
              )}
            </FavoritesProvider>
          </CartProvider>
        </RealAuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
