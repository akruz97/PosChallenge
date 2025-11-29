import Button from "@/src/components/Button";
import { useAuth } from "@/src/hooks/useAuth";
import { StyleSheet, Text, View } from "react-native";

const Home = () => {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Bienvenido {user?.name}</Text>
        <Text>{user?.email}</Text>
      </View>
      <Button
        title="Cerrar sesión"
        onPress={logout}
        style={{ marginVertical: 10 }}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
