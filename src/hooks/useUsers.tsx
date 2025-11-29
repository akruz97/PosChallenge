import { useContext } from "react";
import { Alert } from "react-native";
import { UsersContext } from "../contexts/usersContext";
import { User } from "../interfaces";

export const useUsers = () => {
  const { users, addUser, removeUser } = useContext(UsersContext); // Placeholder for potential future context usage

  const addNewUser = (user: User) => {
    try {
      if (validateEmailExists(user.email)) {
        Alert.alert("Error", "El correo electrónico ya está en uso");
        return null;
      }
      const id = users.length + 1;
      user.id = id;
      addUser(user);
      return true;
    } catch (error) {
      Alert.alert("Error", "No se pudo agregar el usuario");
      return null;
    }
  };

  const validateEmailExists = (email: string) => {
    return users.some((user: User) => user.email === email);
  };

  return { users, addNewUser };
};
