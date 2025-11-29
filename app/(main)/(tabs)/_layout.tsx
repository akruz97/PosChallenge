import { Tabs } from "expo-router";

export default function TabsScreen() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ headerShown: false }} />
      <Tabs.Screen name="users" options={{ headerShown: false }} />
      <Tabs.Screen name="company" options={{ headerShown: false }} />
    </Tabs>
  );
}
