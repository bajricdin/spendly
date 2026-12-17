import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import EmptyState from '@/components/EmptyState';
import TransactionForm from '@/components/TransactionForm';
import { FontSize } from '@/constants/theme';
import { getTransaction } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import { useTransactionsStore } from '@/store/transactions-store';
import { fromFormValues, toFormValues } from '@/utils/transaction-form';
import type { TransactionFormValues } from '@/utils/transaction-form';

// MODAL: edit an existing transaction with the SAME form as "new".
export default function EditTransactionScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const transaction = getTransaction(id);
  const updateTransaction = useTransactionsStore((state) => state.updateTransaction);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  async function handleSubmit(values: TransactionFormValues) {
    await updateTransaction(id, fromFormValues(values));
    close();
  }

  const cancelButton = () => (
    <Pressable onPress={close}>
      <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
    </Pressable>
  );

  // Unknown id: say so, instead of showing an empty form.
  if (!transaction) {
    return (
      <>
        <Stack.Screen options={{ headerLeft: cancelButton }} />
        <EmptyState title="Transaction not found" message="It may have been deleted." />
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerLeft: cancelButton }} />
      {/* the form starts filled in with the saved transaction */}
      <TransactionForm
        initialValues={toFormValues(transaction)}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
      />
    </>
  );
}
