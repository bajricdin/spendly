import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import type { TextInputInstance } from 'react-native';
import { useHeaderHeight } from 'expo-router/react-navigation';
import FilterChip from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Category } from '@/types';
import { validateTransaction } from '@/utils/transaction-form';
import type { TransactionFormValues } from '@/utils/transaction-form';

const CATEGORIES: Category[] = ['Food', 'Transport', 'Shopping', 'Education', 'Bills', 'Salary', 'Other'];

type TransactionFormProps = {
  initialValues: TransactionFormValues;
  submitLabel: string;
  onSubmit: (values: TransactionFormValues) => void;
};

export default function TransactionForm({ initialValues, submitLabel, onSubmit }: TransactionFormProps) {
  const theme = useTheme();
  const headerHeight = useHeaderHeight();

  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const dateRef = useRef<TextInputInstance>(null);
  const amountRef = useRef<TextInputInstance>(null);

  function set<K extends keyof TransactionFormValues>(key: K, value: TransactionFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  // shown only after the first press of Save
  const errors = validateTransaction(values);
  const shown = submitted ? errors : {};

  function handleSave() {
    if (saving) return; // ignore a double tap
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    setSaving(true);
    onSubmit(values);
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior="padding" keyboardVerticalOffset={headerHeight}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <FormField
          label="Title"
          placeholder="e.g. Groceries at Bingo"
          value={values.title}
          onChangeText={(text) => set('title', text)}
          error={shown.title}
          autoCapitalize="sentences"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => dateRef.current?.focus()}
        />
        <FormField
          ref={dateRef}
          label="Date"
          placeholder="YYYY-MM-DD"
          value={values.date}
          onChangeText={(text) => set('date', text)}
          error={shown.date}
          keyboardType="numbers-and-punctuation"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => amountRef.current?.focus()}
        />
        <FormField
          ref={amountRef}
          label="Amount (KM)"
          placeholder="e.g. 12,50"
          value={values.amount}
          onChangeText={(text) => set('amount', text)}
          error={shown.amount}
          keyboardType="decimal-pad"
        />

        <Text style={[styles.label, { color: theme.text }]}>Type</Text>
        <View style={styles.chips}>
          <FilterChip label="Expense" selected={values.type === 'expense'} onPress={() => set('type', 'expense')} />
          <FilterChip label="Income" selected={values.type === 'income'} onPress={() => set('type', 'income')} />
        </View>
        {shown.type ? <Text style={{ color: theme.danger }}>{shown.type}</Text> : null}

        <Text style={[styles.label, { color: theme.text }]}>Category</Text>
        <View style={styles.chips}>
          {CATEGORIES.map((c) => (
            <FilterChip key={c} label={c} selected={values.category === c} onPress={() => set('category', c)} />
          ))}
        </View>
        {shown.category ? <Text style={{ color: theme.danger }}>{shown.category}</Text> : null}

        <View style={styles.switchRow}>
          <Text style={[styles.label, { color: theme.text }]}>Add a note</Text>
          <Switch value={values.hasNote} onValueChange={(on) => set('hasNote', on)} />
        </View>
        {values.hasNote ? (
          <FormField
            label="Note"
            placeholder="e.g. Weekly shopping"
            value={values.note}
            onChangeText={(text) => set('note', text)}
            multiline
          />
        ) : null}

        <Pressable
          onPress={handleSave}
          disabled={saving}
          style={[styles.button, { backgroundColor: theme.primary }]}
        >
          <Text style={{ color: theme.onPrimary, fontWeight: 'bold' }}>{submitLabel}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: Spacing.lg, gap: Spacing.md },
  label: { fontSize: FontSize.small, fontWeight: 'bold' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  button: { minHeight: 48, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center' },
});
