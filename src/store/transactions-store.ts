import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { sampleTransactions } from '@/data/sample-transactions';
import type { Transaction } from '@/types';
import type { TransactionInput } from '@/utils/transaction-form';

type TransactionsState = {
  transactions: Transaction[];
  hydrated: boolean;
  addTransaction: (input: TransactionInput) => void;
  updateTransaction: (id: string, input: TransactionInput) => void;
  deleteTransaction: (id: string) => void;
};

export const useTransactionsStore = create<TransactionsState>()(
  persist(
    (set) => ({
      transactions: sampleTransactions, // used only on the first start
      hydrated: false,

      // always set a new array, so React sees the change
      addTransaction: (input) => {
        const added: Transaction = { ...input, id: String(Date.now()) };
        set((state) => ({ transactions: [added, ...state.transactions] }));
      },

      updateTransaction: (id, input) => {
        set((state) => ({
          transactions: state.transactions.map((t) => (t.id === id ? { ...t, ...input } : t)),
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },
    }),
    {
      name: 'spendly-transactions',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ transactions: state.transactions }), // save only the data
      version: 1,
      // runs when the saved data has been read
      onRehydrateStorage: () => () => {
        useTransactionsStore.setState({ hydrated: true });
      },
    },
  ),
);

export function useTransaction(id: string) {
  return useTransactionsStore((state) => state.transactions.find((t) => t.id === id));
}
