import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import EmptyState from '@/components/EmptyState';
import LoadStatus from '@/components/LoadStatus';
import SummaryRow from '@/components/SummaryRow';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTransactionsStore } from '@/store/transactions-store';
import { formatAmount } from '@/utils/format';

// The Statistics tab: totals, spending per category and the biggest expense.
// It reads the same store as the list, so the numbers are always up to date.
export default function StatsScreen() {
  const theme = useTheme();

  const transactions = useTransactionsStore((state) => state.transactions);
  const status = useTransactionsStore((state) => state.status);

  if (status !== 'ready') return <LoadStatus />;
  if (transactions.length === 0) {
    return <EmptyState title="No statistics yet" message="Add a transaction to see your totals." />;
  }

  // Everything below is calculated from the transactions on every render, not stored.
  const expenses = transactions.filter((t) => t.type === 'expense');

  // Add up the expenses of each category: { Food: 76.3, Bills: 78.45, ... }
  const byCategory: Record<string, number> = {};
  for (const t of expenses) {
    byCategory[t.category] = (byCategory[t.category] ?? 0) + t.amount;
  }

  // Sort a COPY from biggest to smallest amount and take the first one.
  const biggest = [...expenses].sort((a, b) => b.amount - a.amount)[0];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SummaryRow transactions={transactions} />

      {/* only when there is at least one expense */}
      {biggest ? (
        <>
          <Text style={[styles.heading, { color: theme.text }]}>Spending by category</Text>
          <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
            {/* Object.entries turns { Food: 76.3 } into [['Food', 76.3]] so we can map over it */}
            {Object.entries(byCategory).map(([category, total]) => (
              <View key={category} style={styles.row}>
                <Text style={{ color: theme.text }}>{category}</Text>
                <Text style={{ color: theme.expense, fontWeight: 'bold' }}>{total.toFixed(2)} KM</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.heading, { color: theme.text }]}>Biggest expense</Text>
          <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={{ color: theme.text, fontWeight: 'bold' }}>{biggest.title}</Text>
            <Text style={{ color: theme.expense }}>{formatAmount(biggest)}</Text>
            {/* a link to a screen in the OTHER tab: the app switches to Transactions */}
            <Link href={`/transaction/${biggest.id}`} style={[styles.link, { color: theme.primary }]}>
              Open transaction
            </Link>
          </View>
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.md, gap: Spacing.md },
  heading: { fontSize: FontSize.title, fontWeight: 'bold' },
  box: { padding: Spacing.md, borderRadius: Radius.md, borderWidth: 1, gap: Spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { marginTop: Spacing.xs, fontWeight: 'bold' },
});
