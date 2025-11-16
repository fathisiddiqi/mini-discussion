import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  token: string;
};

interface AuthDispatch {
  setToken: (token: string) => void;
}

export const useAuthState = create<AuthState & AuthDispatch>()(
  persist(
    (set) => ({
      token: "",
      setToken: (token) =>
        set(() => ({
          token: token,
        })),
    }),
    {
      name: "auth-storage",
    }
  )
);
