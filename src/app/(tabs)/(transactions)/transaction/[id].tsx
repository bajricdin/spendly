import { Link, Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import EmptyState from '@/components/EmptyState';
import TransactionDetails from '@/components/TransactionDetails';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { getTransaction } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';

// [id] in the file name = a DYNAMIC route: /transaction/1, /transaction/2 ...
// all open this same screen, each with a different id.
export default function TransactionDetailsScreen() {
  const theme = useTheme();
  const router = useRouter();

  // read the [id] part of the address; route parameters are always strings
  const { id } = useLocalSearchParams<{ id: string }>();
  const [transaction, setTransaction] = useState(() => getTransaction(id));

  // Read the transaction again every time this screen comes into view,
  // so the changes from the Edit modal show up after saving.
  useFocusEffect(
    useCallback(() => {
      setTransaction(getTransaction(id));
    }, [id]),
  );

  // No transaction with this id (e.g. /transaction/99): show a message, not a crash.
  if (!transaction) {
    return (
      <>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState title="Transaction not found" message="It may have been deleted." />
      </>
    );
  }

  // If the screen was opened directly (no history), there is nothing to go back to,
  // so we replace it with the list instead.
  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <>
      {/* sets the header title of THIS screen to the transaction's name */}
      <Stack.Screen
        options={{
          title: transaction.title,
          // opens the edit modal for this transaction
          headerRight: () => (
            <Link href={`/edit-transaction/${transaction.id}`} style={{ color: theme.primary, fontSize: FontSize.body }}>
              Edit
            </Link>
          ),
        }}
      />
      <TransactionDetails transaction={transaction}>
        <Pressable onPress={goBack} style={[styles.button, { backgroundColor: theme.primary }]}>
          <Text style={{ color: theme.onPrimary, fontWeight: 'bold' }}>Back to the list</Text>
        </Pressable>
      </TransactionDetails>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
});
