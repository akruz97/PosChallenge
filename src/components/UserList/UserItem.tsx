import { User } from "@/src/interfaces";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const UserItem = ({ user }: { user: User }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text>Nombre: {user.name}</Text>
      <Text>Email: {user.email}</Text>
      <Text>Rol: {user.roleId}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 80,
    backgroundColor: "#fff",
    marginTop: 10,
    margin: 5,
    borderRadius: 10,
    padding: 10,
  },
});

export default UserItem;
