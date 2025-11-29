import { router } from "expo-router";
import React from "react";
import { User } from "../interfaces";
import { loginService } from "../services/auth";

export const AuthContext = React.createContext<{
  signIn: (email: string, password: string) => void;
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

// Este hook permite acceder a la sesión desde cualquier componente

export function AuthProvider(props: React.PropsWithChildren) {
  // Aquí iría tu lógica real de SecureStore / AsyncStorage
  //   const [[isLoading, session], setSession] = React.useState<[boolean, string | null]>([true, null]);

  const [user, setUser] = React.useState<User | null>(null);
  const [token, setToken] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Simular carga de token almacenado
    setTimeout(() => {
      setIsLoading(false);
      //   setToken("nuevo-token");
      //  setSession([false, null]); // Cambia null por "token" para probar logueado
    }, 1000);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        signIn: async (email: string, password: string) => {
          setIsLoading(true);
          const data = await loginService(email, password);
          if (data) {
            const { user, token } = data;
            console.log("Login exitoso:", JSON.stringify(data));
            setTimeout(() => {
              setUser(user);
              setToken(token);
              setIsLoading(false);
              router.replace("/(main)/(tabs)/home");
            }, 2000);
            return;
          }
          //   setToken("nuevo-token");
          //   setIsLoading(false);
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
