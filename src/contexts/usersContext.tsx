import React, { useEffect, useState } from "react";
import { users as dataUsers } from "../data/users";
import { User } from "../interfaces";

// Creamos el contexto
export const UsersContext = React.createContext<{
  users: User[];
  addUser: (user: User) => void;
  removeUser: (userId: number) => void;
}>({
  users: [],
  addUser: (user: User) => {},
  removeUser: (userId: number) => {},
});

export const UsersProvider = ({ children }: { children: React.ReactNode }) => {
  const [users, setUsers] = useState<User[] | []>([]);

  useEffect(() => {
    const data = dataUsers;
    setUsers(data);
  }, []);

  // Acción: Agregar usuario
  const addUser = (user: User) => {
    setUsers((prev) => [...prev, user]);
  };

  // Acción: Eliminar usuario
  const removeUser = (id: number) => {};

  return (
    <UsersContext.Provider value={{ users, addUser, removeUser }}>
      {children}
    </UsersContext.Provider>
  );
};
