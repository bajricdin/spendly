import { StyleSheet, Text, View } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Transaction } from '@/types';

type SummaryRowProps = {
  transactions: Transaction[];
};

export default function SummaryRow({ transactions }: SummaryRowProps) {
  const theme = useTheme();

  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expenses;

  const boxes = [
    { label: 'Income', value: income, color: theme.income },
    { label: 'Expenses', value: expenses, color: theme.expense },
    { label: 'Balance', value: balance, color: theme.text },
  ];

  return (
    <View style={styles.row}>
      {boxes.map((box) => (
        <View
          key={box.label}
          style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}
        >
          <Text style={[styles.value, { color: box.color }]} numberOfLines={1}>
            {box.value.toFixed(2)}
          </Text>
          <Text style={[styles.label, { color: theme.muted }]}>{box.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.sm },
  box: {
    flex: 1,
    padding: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  value: { fontSize: FontSize.title, fontWeight: 'bold' },
  label: { fontSize: FontSize.small },
});
