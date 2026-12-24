import { Link, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import TransactionDetails from '@/components/TransactionDetails';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransaction, useTransactionsStore } from '@/store/transactions-store';

export default function TransactionDetailsScreen() {
  const theme = useTheme();
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id: string }>();
  const transaction = useTransaction(id);
  const hydrated = useTransactionsStore((state) => state.hydrated);

  if (!hydrated) return <Loading />;

  if (!transaction) {
    return (
      <>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState title="Transaction not found" message="It may have been deleted." />
      </>
    );
  }

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: transaction.title,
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
