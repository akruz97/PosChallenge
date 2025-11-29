import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsScreen() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          headerShown: false,
          title: "Usuarios",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="company"
        options={{
          headerShown: false,
          title: "Empresas",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="office-building"
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
