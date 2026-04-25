import { Feather, Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

const GREEN = '#4CAF50';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: GREEN,
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#eee',
          paddingBottom: 8,
          paddingTop: 6,
          height: 62,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      {/* Accueil - maison outline */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }}
      />
      {/* Rechercher - loupe */}
      <Tabs.Screen
        name="rechercher"
        options={{
          title: 'Rechercher',
          tabBarIcon: ({ color }) => (
            <Feather name="search" size={23} color={color} />
          ),
        }}
      />
      {/* Rendez-vous - calendrier */}
      <Tabs.Screen
        name="rendez-vous"
        options={{
          title: 'Rendez-vous',
          tabBarIcon: ({ color }) => (
            <Feather name="calendar" size={23} color={color} />
          ),
        }}
      />
      {/* Chat - bulle outline */}
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarIcon: ({ color }) => (
            <Ionicons name="chatbubble-outline" size={23} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
