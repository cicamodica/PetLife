import { createContext, useState } from "react";

export interface User {
  email: string;
  name: string;
  password: string;
  isLoggedIn: boolean;
  perfil: "tutor" | "veterinario";
  id: number
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

export const UserContext = createContext<UserContextType>({
  user: null,
  setUser: (user: User | null) => {},
});

const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  return <UserContext value={{ user, setUser }}>{children}</UserContext>;
};

export default UserProvider;
