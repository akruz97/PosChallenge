import FloatButton from "@/src/components/FloatButton";
import { UserList } from "@/src/components/UserList";
import { useUsers } from "@/src/hooks/useUsers";
import { StyleSheet, Text, View } from "react-native";

const UsersPage = () => {
  const { users } = useUsers();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Usuarios</Text>
      <UserList users={users} />
      <FloatButton />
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
