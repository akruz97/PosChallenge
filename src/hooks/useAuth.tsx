import React from "react";
import { AuthContext } from "../contexts/authContext";

export function useAuth() {
  const { token, isLoading, signIn, signOut } = React.useContext(AuthContext);

  return {
    token,
    isLoading,
    signIn,
    signOut,
  };
}
