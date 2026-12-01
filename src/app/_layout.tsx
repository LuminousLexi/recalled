import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4A6B56',
        tabBarInactiveTintColor: '#7A857E',
        tabBarStyle: {
          backgroundColor: '#FDF8F9',
          borderTopColor: '#E5E5E5',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'All Recalls',
          // Using simple text/emoji since you don't have icon libraries installed
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>📋</Text>,
        }}
      />
      <Tabs.Screen
        name="viewbookmarks"
        options={{
          title: 'Bookmarks',
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>🔖</Text>,
        }}
      />
    </Tabs>
  );
}