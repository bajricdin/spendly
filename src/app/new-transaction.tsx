import { Stack, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import TransactionForm from '@/components/TransactionForm';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransactionsStore } from '@/store/transactions-store';
import { emptyFormValues, fromFormValues } from '@/utils/transaction-form';
import type { TransactionFormValues } from '@/utils/transaction-form';

// MODAL: create a new transaction with the shared form.
export default function NewTransactionScreen() {
  const theme = useTheme();
  const router = useRouter();
  const addTransaction = useTransactionsStore((state) => state.addTransaction);

  // Close the modal. If it was opened directly (no history), go to the list instead.
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  // Called by the form with valid values: convert, save in the store, close.
  async function handleSubmit(values: TransactionFormValues) {
    await addTransaction(fromFormValues(values));
    close();
  }

  return (
    <>
      {/* a modal has no back arrow, so we add a Cancel button on the left of its header */}
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close}>
              <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <TransactionForm initialValues={emptyFormValues()} submitLabel="Save" onSubmit={handleSubmit} />
    </>
  );
}
