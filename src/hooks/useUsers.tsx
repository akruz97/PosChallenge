import { useState } from "react";
import { users as dataUsers } from "../data/users";
import { User } from "../interfaces";

export const useUsers = () => {
  const [users, setUsers] = useState<User[] | []>(dataUsers);

  return { users, setUsers };
};
