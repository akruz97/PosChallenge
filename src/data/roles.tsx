import { Role } from "../interfaces";

export const roles: Role[] = [
  { id: 1, name: "ADMIN", description: "Administrator with full access" },
  { id: 2, name: "SERVER", description: "Standard user with limited access" },
  {
    id: 3,
    name: "COOK",
    description: "Cook with access to kitchen operations",
  },
];
