import React from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from './src/constants/colors';

import HomeScreen from './src/screens/HomeScreen';
import DealsScreen from './src/screens/DealsScreen';
import ScanScreen from './src/screens/ScanScreen';
import FinanceScreen from './src/screens/FinanceScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// Simulation Screens
import TopUpScreen from './src/screens/TopUpScreen';
import TransferScreen from './src/screens/TransferScreen';
import QRISScreen from './src/screens/QRISScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity
    style={styles.scanButtonWrapper}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <LinearGradient
      colors={[Colors.primary, Colors.primaryDark]}
      style={styles.scanButton}
    >
      {children}
    </LinearGradient>
  </TouchableOpacity>
);

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: true,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: Colors.primary,
      tabBarInactiveTintColor: Colors.textGray,
      tabBarLabelStyle: styles.tabBarLabel,
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="home" size={22} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Deals"
      component={DealsScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="pricetag" size={22} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Scan"
      component={QRISScreen}
      options={{
        tabBarIcon: ({ focused }) => (
          <Ionicons name="qr-code" size={26} color={Colors.white} />
        ),
        tabBarLabel: () => null,
        tabBarButton: (props) => <CustomTabBarButton {...props} />,
      }}
    />
    <Tab.Screen
      name="Finance"
      component={FinanceScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="stats-chart" size={22} color={color} />
        ),
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="person" size={22} color={color} />
        ),
      }}
    />
  </Tab.Navigator>
);

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="TopUp" component={TopUpScreen} />
          <Stack.Screen name="Transfer" component={TransferScreen} />
          <Stack.Screen name="QRIS" component={QRISScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'ios' ? 85 : 65,
    backgroundColor: Colors.white,
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  scanButtonWrapper: {
    top: -20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
});
