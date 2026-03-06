import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface AuthStateType {
  accessToken: string | null;
  user: { id: number; email: string } | null;
  setAccessToken: (token: string) => void;
  setUser: (user: { id: number; email: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStateType>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      setAccessToken: (token) => set({ accessToken: token }),
      setUser: (user) => set({ user }),
      logout: () => set({ accessToken: null, user: null }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        user: state.user,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
