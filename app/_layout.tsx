import { AuthProvider } from "@/src/contexts/authContext";
import { CompaniesProvider } from "@/src/contexts/companyContext";
import { UsersProvider } from "@/src/contexts/usersContext";
import { useAuth } from "@/src/hooks/useAuth";
import { Stack } from "expo-router";
import { useEffect } from "react";
import "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export const unstable_settings = {
  anchor: "(tabs)",
};

const isLogin = false; // Replace with your actual login check logic

const AppContent = () => {
  const { isLoading, token } = useAuth();

  useEffect(() => {
    if (!isLoading && token) {
      console.log("Token:", token);
    }
  }, [token]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={token != null}>
          <Stack.Screen name="(main)/(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="new-user" options={{ headerShown: false }} />
        </Stack.Protected>
        <Stack.Protected guard={token == null}>
          <Stack.Screen name="sign-in" options={{ headerShown: false }} />
        </Stack.Protected>
      </Stack>
    </SafeAreaView>
  );
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <UsersProvider>
        <CompaniesProvider>
          <AppContent />
        </CompaniesProvider>
      </UsersProvider>
    </AuthProvider>
  );
}
