import { useMemo, useState } from "react";
import { AuthContext } from "./authContext.js";

const localUser = {
  id: "local-user",
  name: "You",
  username: "",
  role: "",
  bio: "",
  location: "",
  avatar: "",
  cover: "",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(localUser);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login: () => setUser(localUser),
      logout: () => setUser(null),
      updateUser: (profile) => setUser((previous) => ({ ...previous, ...profile })),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
