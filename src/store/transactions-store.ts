import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { sampleTransactions } from '@/data/sample-transactions';
import type { Transaction } from '@/types';
import type { TransactionInput } from '@/utils/transaction-form';

// What the store holds: the data AND the functions (actions) that change it.
type TransactionsState = {
  transactions: Transaction[];
  hydrated: boolean; // has the saved data been read from the phone?
  addTransaction: (input: TransactionInput) => void;
  updateTransaction: (id: string, input: TransactionInput) => void;
  deleteTransaction: (id: string) => void;
};

// The GLOBAL store: one copy of the transactions that every screen reads.
// persist saves the data on the phone after every set, and reads it back when the app starts.
export const useTransactionsStore = create<TransactionsState>()(
  persist(
    (set) => ({
      transactions: sampleTransactions, // only used when nothing is saved yet
      hydrated: false,

      // Every change sets a NEW array. Never push or splice here:
      // with the same array, React does not see a change.
      addTransaction: (input) => {
        const added: Transaction = { ...input, id: String(Date.now()) }; // the time = a unique id
        set((state) => ({ transactions: [added, ...state.transactions] })); // new one first
      },

      // { ...t, ...input } = the old fields (id, receipt photo), overwritten by the new ones
      updateTransaction: (id, input) => {
        set((state) => ({
          transactions: state.transactions.map((t) => (t.id === id ? { ...t, ...input } : t)),
        }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id), // keep all the others
        }));
      },
    }),
    {
      name: 'spendly-transactions', // the key it is saved under
      storage: createJSONStorage(() => AsyncStorage), // as JSON text, in the phone's storage
      partialize: (state) => ({ transactions: state.transactions }), // save ONLY the data
      version: 1, // increase it if the shape of a transaction ever changes
      // returns a function that runs when reading is finished (also when nothing was saved)
      onRehydrateStorage: () => () => {
        useTransactionsStore.setState({ hydrated: true });
      },
    },
  ),
);

// One transaction by its id (undefined when there is none), for details and edit.
// Ids are strings ('1', '2'...), and so are route parameters, so we compare strings.
export function useTransaction(id: string) {
  return useTransactionsStore((state) => state.transactions.find((t) => t.id === id));
}
