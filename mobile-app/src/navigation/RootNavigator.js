import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { COLORS, FONT_SIZES } from '../theme';
import TabBarIcon from '../components/TabBarIcon';

// Screens - Auth
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// Screens - Main
import HomeScreen from '../screens/home/HomeScreen';
import MenuScreen from '../screens/menu/MenuScreen';
import MenuDetailsScreen from '../screens/menu/MenuDetailsScreen';
import LocationsScreen from '../screens/locations/LocationsScreen';
import CartScreen from '../screens/cart/CartScreen';
import CheckoutScreen from '../screens/checkout/CheckoutScreen';
import OrdersScreen from '../screens/orders/OrdersScreen';
import OrderDetailsScreen from '../screens/orders/OrderDetailsScreen';
import RewardsScreen from '../screens/rewards/RewardsScreen';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import AccountScreen from '../screens/account/AccountScreen';
import EditProfileScreen from '../screens/account/EditProfileScreen';

// Screens - Brand
import {
  BrandStoryScreen,
  GalleryScreen,
  EventsScreen,
  SupportScreen,
  MerchandiseScreen,
} from '../screens/brand';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const headerOptions = {
  headerStyle: { backgroundColor: COLORS.background, borderBottomColor: COLORS.cardBorder, borderBottomWidth: 1 },
  headerTintColor: COLORS.primary,
  headerTitleStyle: { fontWeight: '700', fontSize: FONT_SIZES.h5, color: COLORS.textPrimary },
  headerShadowVisible: false,
  headerTitle: () => (
    <Image
      source={require('../../assets/images/logo.jpg')}
      style={{ width: 120, height: 40 }}
      contentFit="contain"
    />
  ),
};

// Home Stack
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerTitle: () => (
        <Image
          source={require('../../assets/images/logo.jpg')}
          style={{ width: 120, height: 40 }}
          contentFit="contain"
        />
      )}} />
    </Stack.Navigator>
  );
}

// Menu Stack
function MenuStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="MenuMain" component={MenuScreen} options={{ title: 'Menu' }} />
      <Stack.Screen name="MenuItemDetails" component={MenuDetailsScreen} options={{ title: 'Item Details', headerTransparent: true }} />
      <Stack.Screen name="CartScreen" component={CartScreen} options={{ title: 'Shopping Cart' }} />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} options={{ title: 'Checkout' }} />
    </Stack.Navigator>
  );
}

// Orders Stack
function OrdersStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="OrdersMain" component={OrdersScreen} options={{ title: 'Orders' }} />
      <Stack.Screen name="OrderDetailsScreen" component={OrderDetailsScreen} options={{ title: 'Order Details' }} />
    </Stack.Navigator>
  );
}

// Account Stack
function AccountStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen name="AccountMain" component={AccountScreen} options={{ title: 'Account' }} />
      <Stack.Screen name="Rewards" component={RewardsScreen} options={{ title: 'Rewards' }} />
      <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favorites' }} />
      <Stack.Screen name="BrandStory" component={BrandStoryScreen} options={{ title: 'Our Story' }} />
      <Stack.Screen name="Gallery" component={GalleryScreen} options={{ title: 'Gallery' }} />
      <Stack.Screen name="Events" component={EventsScreen} options={{ title: 'Events' }} />
      <Stack.Screen name="Support" component={SupportScreen} options={{ title: 'Support' }} />
      <Stack.Screen name="Merchandise" component={MerchandiseScreen} options={{ title: 'Merchandise' }} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Edit Profile' }} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} options={{ headerShown: false, presentation: 'modal' }} />
    </Stack.Navigator>
  );
}

// Main Navigation
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: 'transparent',
          borderTopWidth: 0,
          height: 88,
          paddingBottom: 25,
          paddingTop: 10,
          // Subtle shadow on top
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 15,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          letterSpacing: 0.5,
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => <TabBarIcon name="home" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="MenuTab"
        component={MenuStack}
        options={{
          tabBarLabel: 'Menu',
          tabBarIcon: ({ focused }) => <TabBarIcon name="menu" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="LocationsTab"
        component={LocationsScreen}
        options={{
          tabBarLabel: 'Locations',
          tabBarIcon: ({ focused }) => <TabBarIcon name="locations" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="OrdersTab"
        component={OrdersStack}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ focused }) => <TabBarIcon name="orders" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="AccountTab"
        component={AccountStack}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: ({ focused }) => <TabBarIcon name="account" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

// Root Navigation
function RootNavigator() {
  return (
    <NavigationContainer>
      <MainTabs />
    </NavigationContainer>
  );
}

export default RootNavigator;
