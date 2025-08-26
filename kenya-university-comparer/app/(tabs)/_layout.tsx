import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native-reanimated/lib/typescript/Animated";

export default function TabsLayout() {
  return (
    <Tabs 
    screenOptions={{ 
      headerShown: false, 
      tabBarActiveTintColor: "#2563eb", // active blue
      tabBarInactiveTintColor: "#94a3b8", //Neutral gray for inactive
      tabBarStyle: {
        backgroundColor: "#f9fafb", // Almost white (light gray/neutral)
          // borderTopWidth: 1,
          // borderTopColor: "#e5e7eb", // soft border
          height: 72,
          paddingBottom: 6,
          paddingTop: 6,
      },
       }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="compare"
        options={{
          title: "Compare",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="stats-chart-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-circle-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
