import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
  userId: string;
};

type User = {
  id: string;
  email: string;
  name: string;
};

interface AppState {
  user: User | null;
  transactions: Transaction[];
  setUser: (user: User | null) => void;
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  getTransactionsByUser: (userId: string) => Transaction[];
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      transactions: [],
      setUser: (user) => set({ user }),
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [...state.transactions, transaction],
        })),
      updateTransaction: (id, updatedTransaction) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updatedTransaction } : t
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),
      getTransactionsByUser: (userId) =>
        get().transactions.filter((t) => t.userId === userId),
    }),
    {
      name: 'financial-app-storage',
    }
  )
);