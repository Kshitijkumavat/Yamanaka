import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Trip, Expense, Member } from "./types";
import { generateId } from "./utils";

interface TripState {
  trips: Trip[];
  addTrip: (name: string, memberNames: string[]) => void;
  deleteTrip: (id: string) => void;
  addMember: (tripId: string, name: string) => void;
  addExpense: (tripId: string, expense: Omit<Expense, "id" | "date">) => void;
  deleteExpense: (tripId: string, expenseId: string) => void;
}

export const useTripStore = create<TripState>()(
  persist(
    (set) => ({
      trips: [],
      addTrip: (name, memberNames) =>
        set((state) => {
          const members: Member[] = memberNames.map((n) => ({
            id: generateId(),
            name: n,
          }));
          return {
            trips: [
              ...state.trips,
              {
                id: generateId(),
                name,
                currency: "₹",
                members,
                expenses: [],
              },
            ],
          };
        }),
      deleteTrip: (id) =>
        set((state) => ({
          trips: state.trips.filter((t) => t.id !== id),
        })),
      addMember: (tripId, name) =>
        set((state) => ({
          trips: state.trips.map((t) =>
            t.id === tripId
              ? {
                  ...t,
                  members: [...t.members, { id: generateId(), name }],
                }
              : t,
          ),
        })),
      addExpense: (tripId, expenseData) =>
        set((state) => ({
          trips: state.trips.map((t) => {
            if (t.id !== tripId) return t;
            return {
              ...t,
              expenses: [
                ...t.expenses,
                {
                  ...expenseData,
                  id: generateId(),
                  date: new Date().toISOString(),
                },
              ],
            };
          }),
        })),
      deleteExpense: (tripId, expenseId) =>
        set((state) => ({
          trips: state.trips.map((t) => {
            if (t.id !== tripId) return t;
            return {
              ...t,
              expenses: t.expenses.filter((e) => e.id !== expenseId),
            };
          }),
        })),
    }),
    {
      name: "split-storage",
    },
  ),
);
