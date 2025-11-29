import { AuthResponse } from "../interfaces";

export const loginService = async (
  email: string,
  password: string
): Promise<AuthResponse | null> => {
  if (email === "admin@example.com" && password === "admin123") {
    return {
      token: "token",
      user: {
        id: "1",
        name: "Admin",
        email: "admin@example.com",
        password: "admin123",
        rolId: 1,
      },
    };
  }

  return null;
};
