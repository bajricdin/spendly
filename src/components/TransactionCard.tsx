import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Category, Transaction } from '@/types';
import { formatAmount } from '@/utils/format';

// The type of a valid Ionicons icon name, e.g. 'bus-outline'.
type IconName = ComponentProps<typeof Ionicons>['name'];

// One outline icon per category. Record<Category, IconName> means: every category
// must have exactly one icon, so TypeScript complains if we forget one or misspell it.
const CATEGORY_ICONS: Record<Category, IconName> = {
  Food: 'fast-food-outline',
  Transport: 'bus-outline',
  Shopping: 'bag-handle-outline',
  Education: 'school-outline',
  Bills: 'flash-outline',
  Salary: 'wallet-outline',
  Other: 'ellipsis-horizontal',
};

// Props = the inputs this component receives from its parent.
type TransactionCardProps = {
  transaction: Transaction;
  style?: StyleProp<ViewStyle>; // optional: lets the screen set the card's width
  onPress?: () => void; // optional: what happens when the card is tapped
  onLongPress?: () => void; // optional: what happens when the card is held down
};

// Shows one transaction in the list. The whole card can be pressed.
export default function TransactionCard({
  transaction,
  style,
  onPress,
  onLongPress,
}: TransactionCardProps) {
  const theme = useTheme(); // colours for light or dark mode
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? theme.income : theme.expense;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress} // hold the card for about half a second
      // for screen readers (VoiceOver / TalkBack): what this is and what it does
      accessibilityRole="button"
      accessibilityLabel={`${transaction.title}, ${transaction.category}, ${formatAmount(transaction)}`}
      accessibilityHint="Opens the transaction. Long press to delete."
      android_ripple={{ color: theme.border }} // touch ripple effect on Android
      // layout from styles, colours from the theme, "style" prop LAST so it wins
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      {/* the icon box, with a small badge over its top-right corner */}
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

// Only LAYOUT here (sizes, spacing). No colours: those depend on the theme,
// and useTheme() can only be called inside the component, not here.
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // icon, info and amount side by side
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
    position: 'absolute', // taken out of the normal layout and placed on top
    top: -Spacing.xs,
    right: -Spacing.xs,
    minWidth: 18,
    paddingHorizontal: Spacing.xs,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: 'bold',
    textAlign: 'center',
    overflow: 'hidden', // needed on iOS for the rounded corners on Text
  },
  info: { flex: 1 }, // take all free space, pushing the amount to the right
  title: { fontSize: FontSize.body, fontWeight: 'bold' },
  details: { marginTop: Spacing.xs, fontSize: FontSize.small },
  amount: { fontSize: FontSize.body, fontWeight: 'bold' },
});
