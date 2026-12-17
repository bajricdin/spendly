import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import FilterChip from '@/components/FilterChip';
import LoadStatus from '@/components/LoadStatus';
import SummaryRow from '@/components/SummaryRow';
import TransactionCard from '@/components/TransactionCard';
import { Spacing } from '@/constants/theme';
import { useTransactionsStore } from '@/store/transactions-store';
import type { Transaction, TransactionType } from '@/types';

// Which transactions to show: all of them, or only one type.
type Filter = 'all' | TransactionType;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expenses' },
];

// The first screen of the app (index = home). Shows all transactions.
export default function HomeScreen() {
  const router = useRouter(); // lets us open other screens from code
  const insets = useSafeAreaInsets(); // space taken by the notch / home indicator

  // Global state: one selector per value. The screen re-renders when that value changes.
  const transactions = useTransactionsStore((state) => state.transactions);
  const status = useTransactionsStore((state) => state.status);
  const refresh = useTransactionsStore((state) => state.refresh);
  const deleteTransaction = useTransactionsStore((state) => state.deleteTransaction);

  // Local state: only this screen needs it.
  const [refreshing, setRefreshing] = useState(false); // pull-to-refresh spinner
  const [filter, setFilter] = useState<Filter>('all');

  // Pull-to-refresh: the old list stays visible under the small spinner.
  async function handleRefresh() {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }

  // Long press on a card: ask first, then remove it from the store.
  function confirmDelete(transaction: Transaction) {
    Alert.alert('Delete transaction?', `"${transaction.title}" will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteTransaction(transaction.id),
      },
    ]);
  }

  // Grid: 1 column on phones, 2 from 600 wide, 3 from 900 wide.
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  // Derived value: the list we actually show, calculated from state on every render.
  const visible = filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);

  // Not loaded yet (or failed): a spinner or the error message.
  if (status !== 'ready') return <LoadStatus />;

  return (
    <FlatList
      key={columns} // a new list when the number of columns changes (required by FlatList)
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined} // only allowed with 2+ columns
      data={visible}
      keyExtractor={(t) => t.id}
      renderItem={({ item }) => (
        <TransactionCard
          transaction={item}
          style={{ width: cardWidth }}
          // open the details screen of this transaction, e.g. /transaction/2
          onPress={() => router.push(`/transaction/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      // above the items, scrolls together with them
      ListHeaderComponent={
        <View style={styles.header}>
          <SummaryRow transactions={transactions} />
          <View style={styles.chips}>
            {FILTERS.map((f) => (
              <FilterChip
                key={f.value}
                label={f.label}
                selected={filter === f.value}
                onPress={() => setFilter(f.value)}
              />
            ))}
          </View>
        </View>
      }
      // shown instead of the items when "visible" is empty
      ListEmptyComponent={
        filter === 'all' ? (
          <EmptyState title="No transactions yet" message="Your transactions will appear here." />
        ) : (
          <EmptyState
            title={filter === 'income' ? 'No income yet' : 'No expenses yet'}
            message="Choose another filter."
          />
        )
      }
      refreshing={refreshing}
      onRefresh={handleRefresh}
      // flexGrow: 1 lets the empty state fill the screen so it can be centred
      contentContainerStyle={[styles.list, { paddingBottom: Spacing.md + insets.bottom }]}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: Spacing.md, flexGrow: 1 },
  header: { gap: Spacing.md, marginBottom: Spacing.md },
  chips: { flexDirection: 'row', gap: Spacing.sm },
});
