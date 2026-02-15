import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ProfileIntelligence } from "./types";

interface IntelligenceState {
  history: Record<string, ProfileIntelligence>;
  saveIntelligence: (id: string, data: ProfileIntelligence) => void;
  deleteIntelligence: (id: string) => void;
  clearHistory: () => void;
}

export const useIntelligenceStore = create<IntelligenceState>()(
  persist(
    (set) => ({
      history: {},
      saveIntelligence: (id, data) =>
        set((state) => ({
          history: { ...state.history, [id]: data },
        })),
      deleteIntelligence: (id) =>
        set((state) => {
          const newHistory = { ...state.history };
          delete newHistory[id];
          return { history: newHistory };
        }),
      clearHistory: () => set({ history: {} }),
    }),
    {
      name: "Yamanaka-intelligence-storage",
    },
  ),
);
