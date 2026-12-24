import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Category, Transaction } from '@/types';
import { formatAmount } from '@/utils/format';

type IconName = ComponentProps<typeof Ionicons>['name'];

const CATEGORY_ICONS: Record<Category, IconName> = {
  Food: 'fast-food-outline',
  Transport: 'bus-outline',
  Shopping: 'bag-handle-outline',
  Education: 'school-outline',
  Bills: 'flash-outline',
  Salary: 'wallet-outline',
  Other: 'ellipsis-horizontal',
};

type TransactionCardProps = {
  transaction: Transaction;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onLongPress?: () => void;
};

export default function TransactionCard({
  transaction,
  style,
  onPress,
  onLongPress,
}: TransactionCardProps) {
  const theme = useTheme();
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? theme.income : theme.expense;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={`${transaction.title}, ${transaction.category}, ${formatAmount(transaction)}`}
      accessibilityHint="Opens the transaction. Long press to delete."
      android_ripple={{ color: theme.border }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={[styles.icon, { backgroundColor: theme.background }]}>
        <Ionicons name={CATEGORY_ICONS[transaction.category]} size={22} color={theme.primary} />
        <Text style={[styles.badge, { backgroundColor: amountColor, color: theme.onPrimary }]}>
          {isIncome ? '+' : '−'}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
          {transaction.title}
        </Text>
        <Text style={[styles.details, { color: theme.muted }]}>
          {transaction.category} · {transaction.date}
        </Text>
      </View>

      <Text style={[styles.amount, { color: amountColor }]}>{formatAmount(transaction)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  pressed: { opacity: 0.6 },
  icon: {
    width: 44,
    height: 44,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -Spacing.xs,
    right: -Spacing.xs,
    minWidth: 18,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: 'bold',
    textAlign: 'center',
    overflow: 'hidden',
  },
  info: { flex: 1 },
  title: { fontSize: FontSize.body, fontWeight: 'bold' },
  details: { marginTop: Spacing.xs, fontSize: FontSize.small },
  amount: { fontSize: FontSize.body, fontWeight: 'bold' },
});
