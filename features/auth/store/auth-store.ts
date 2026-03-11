import { Profile } from "@/types/profile/profile.types";
import { create } from "zustand";

interface AuthStore {
  // State
  profile: Profile | null;
  isHydrated: boolean;

  // Actions
  setProfile: (profile: Profile | null) => void;
  setHydrated: (value: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  profile: null,
  isHydrated: false,

  setProfile: (profile) => set({ profile }),
  setHydrated: (value) => set({ isHydrated: value }),
  clearAuth: () => set({ profile: null }),
}));