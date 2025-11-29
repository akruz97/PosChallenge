import { router } from "expo-router";
import React, { useContext } from "react";
import { User } from "../interfaces";
import { UsersContext } from "./usersContext";

export const AuthContext = React.createContext<{
  signIn: (user: User, token: string) => void;
  signOut: () => void;
  token: string | null;
  user: User | null;
  isLoading: boolean;
}>({
  signIn: () => null,
  signOut: () => null,
  token: null,
  user: null,
  isLoading: false,
});

export function AuthProvider(props: React.PropsWithChildren) {
  const { users } = useContext(UsersContext);
  const [user, setUser] = React.useState<User | null>(null);
  const [token, setToken] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Simular carga de token almacenado
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        signIn: async (user: User, token: string) => {
          setIsLoading(true);
          console.log("Login exitoso:", JSON.stringify(user));
          setTimeout(() => {
            setUser(user);
            setToken("nuevo-token");
            setIsLoading(false);
            router.replace("/(main)/(tabs)");
          }, 2000);
          return;
        },
        signOut: () => {
          setUser(null);
          setToken(null);
          setIsLoading(false);
        },
        token,
        isLoading,
        user,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
