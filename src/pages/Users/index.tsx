import FloatButton from "@/src/components/FloatButton";
import { UserList } from "@/src/components/UserList";
import { useUsers } from "@/src/hooks/useUsers";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const UsersPage = () => {
  const { users } = useUsers();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Usuarios</Text>
      <UserList users={users} />
      <FloatButton onPress={() => router.push("/new-user")} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 10,
  },
});

export default UsersPage;
