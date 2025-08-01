import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Screens
import HomeScreen from '../screens/HomeScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import EntryDetailScreen from '../screens/EntryDetailScreen';
import AdvancedSearchScreen from '../screens/AdvancedSearchScreen';
import SettingsScreen from '../screens/SettingsScreen';
import EntryListScreen from '../screens/EntryListScreen';

import { RootStackParamList, BottomTabParamList, CategoriesStackParamList } from './types';
import { COLORS } from '../constants/colors';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<BottomTabParamList>();
const Drawer = createDrawerNavigator();
const CategoriesStackNav = createStackNavigator<CategoriesStackParamList>();

const CategoriesNavigator = () => (
    <CategoriesStackNav.Navigator screenOptions={{ headerShown: false }}>
        <CategoriesStackNav.Screen name="Categories" component={CategoriesScreen} />
        <CategoriesStackNav.Screen name="EntryList" component={EntryListScreen} />
    </CategoriesStackNav.Navigator>
)

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        const icons = {
          Home: 'home-outline',
          CategoriesStack: 'folder-multiple-outline',
          Search: 'magnify',
        };
        return <Icon name={icons[route.name]} size={size} color={color} />;
      },
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textSecondary,
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="CategoriesStack" component={CategoriesNavigator} options={{ title: 'Categories' }} />
    <Tab.Screen name="Search" component={AdvancedSearchScreen} />
  </Tab.Navigator>
);

const DrawerNavigator = () => (
  <Drawer.Navigator>
    <Drawer.Screen name="InfoHub Pro" component={TabNavigator} />
    <Drawer.Screen name="Settings" component={SettingsScreen} />
  </Drawer.Navigator>
);

const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Drawer" component={DrawerNavigator} />
    <Stack.Screen name="EntryDetail" component={EntryDetailScreen} options={{ headerShown: true, title: 'Entry Details' }} />
    {/* Add other modal/full-screen stacks here, e.g., AddCategory */}
  </Stack.Navigator>
);

export default AppNavigator;