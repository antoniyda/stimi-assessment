import 'react';
import { Tabs } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';

import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tabIconSelected,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].text,
        tabBarStyle: [
          {
            paddingHorizontal: 36,
            paddingBottom: 16,
            paddingTop: 16,
            height: 79,
            justifyContent: 'space-between',
            backgroundColor: Colors[colorScheme ?? 'dark'].background,
            borderTopWidth: 1,
            borderColor: Colors[colorScheme ?? 'dark'].border,
          },
        ],
        tabBarLabelStyle: [{
          fontFamily: 'Poppins'
        }],
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="sports"
        options={{
          title: 'Sports',
          tabBarIcon: ({ color }) => <Ionicons name="basketball-outline" size={24} color={color} style={{ transform: [{ scaleX: -1 }] }} />,
        }}
      />
      <Tabs.Screen
        name="mybets"
        options={{
          title: 'My Bets',
          tabBarIcon: ({ color }) => <Feather name="dollar-sign" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="livenow"
        options={{
          title: 'Live Now',
          tabBarIcon: ({ color }) => <Feather name="play-circle" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
