import { useSafeAreaInsets } from "react-native-safe-area-context";
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { colors } from "../theme/colors";
import { useAuth } from "../context/AuthContext";

import OnboardingScreen from "../screens/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";

import MainTabNavigator from "./MainTabNavigator";
import CategoryScreen from "../screens/CategoryScreen";
import RestaurantScreen from "../screens/RestaurantScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import TrackingScreen from "../screens/TrackingScreen";
import OrderConfirmationScreen from "../screens/OrderConfirmationScreen";
import OrdersHistoryScreen from "../screens/OrdersHistoryScreen";

import AddressScreen from "../screens/AddressScreen";

const Stack = createNativeStackNavigator();

function AuthStack({ initialRouteName }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRouteName}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

function AppStack() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { paddingBottom: bottom } }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} options={{ contentStyle: { paddingBottom: 0 } }} />
      <Stack.Screen name="Address" component={AddressScreen} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="Restaurant" component={RestaurantScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="Tracking" component={TrackingScreen} />
      <Stack.Screen
        name="OrderConfirmation"
        component={OrderConfirmationScreen}
        options={{ gestureEnabled: false, contentStyle: { paddingBottom: 0 } }}
      />
      <Stack.Screen name="OrdersHistory" component={OrdersHistoryScreen} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const { isAuthenticated, initializing, skipOnboarding } = useAuth();

  if (initializing) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return isAuthenticated ? (
    <AppStack />
  ) : (
    <AuthStack initialRouteName={skipOnboarding || "Onboarding"} />
  );
}
