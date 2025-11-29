import React, { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import { UsersContext } from "../contexts/usersContext";

export function useAuth() {
  const { token, isLoading, signIn, signOut } = React.useContext(AuthContext);
  const { users } = useContext(UsersContext);

  const login = async (email: string, password: string) => {
    try {
      const dataLogin = users.find(
        (user) => user.email === email && user.password === password
      );
      if (dataLogin) {
        signIn(dataLogin, "token");
        return true;
      }

      return true;
    } catch (error) {
      return null;
    }
  };

  return {
    token,
    isLoading,
    signIn,
    signOut,
    login,
  };
}
