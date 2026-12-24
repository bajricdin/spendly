import { Stack, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import TransactionForm from '@/components/TransactionForm';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransactionsStore } from '@/store/transactions-store';
import { emptyFormValues, fromFormValues } from '@/utils/transaction-form';
import type { TransactionFormValues } from '@/utils/transaction-form';

export default function NewTransactionScreen() {
  const theme = useTheme();
  const router = useRouter();
  const addTransaction = useTransactionsStore((state) => state.addTransaction);

  // opened directly from a link: nothing to go back to
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function handleSubmit(values: TransactionFormValues) {
    addTransaction(fromFormValues(values));
    close();
  }

  return (
    <>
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
