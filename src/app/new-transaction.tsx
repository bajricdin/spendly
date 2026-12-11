import { Stack, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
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
import { saveTransaction } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { Category } from '@/types';
import { emptyFormValues, fromFormValues, validateTransaction } from '@/utils/transaction-form';
import type { TransactionFormValues } from '@/utils/transaction-form';

const CATEGORIES: Category[] = ['Food', 'Transport', 'Shopping', 'Education', 'Bills', 'Salary', 'Other'];

// MODAL: the form to create a new transaction.
export default function NewTransactionScreen() {
  const theme = useTheme();
  const router = useRouter();
  const headerHeight = useHeaderHeight();

  // ALL values in one state object (controlled inputs: the state is the truth)
  const [values, setValues] = useState(emptyFormValues);
  const [submitted, setSubmitted] = useState(false); // has Save been pressed once?
  const [saving, setSaving] = useState(false);

  // refs = handles to the text fields, so "Next" can move the cursor into the next one
  const dateRef = useRef<TextInputInstance>(null);
  const amountRef = useRef<TextInputInstance>(null);

  // Close the modal. If it was opened directly (no history), go to the list instead.
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  // Change ONE field: copy all values (...v) and replace just this key.
  function set<K extends keyof TransactionFormValues>(key: K, value: TransactionFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  // Errors are CALCULATED on every render (not stored in state),
  // and only SHOWN after the first press of Save.
  const errors = validateTransaction(values);
  const shown = submitted ? errors : {};

  async function handleSave() {
    if (saving) return; // a second quick tap does nothing
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return; // still errors: show them, don't save
    setSaving(true);
    try {
      await saveTransaction(fromFormValues(values)); // convert the strings, then save
      close();
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {/* a modal has no back arrow, so we add a Cancel button on the left of its header */}
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close}>
              <Text style={{ color: theme.primary, fontSize: FontSize.body }}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      {/* pushes the content up when the keyboard opens (offset = height of the header) */}
      <KeyboardAvoidingView style={styles.flex} behavior="padding" keyboardVerticalOffset={headerHeight}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled" // first tap on Save saves, instead of only closing the keyboard
          keyboardDismissMode="on-drag" // scrolling closes the keyboard
        >
          <FormField
            label="Title"
            placeholder="e.g. Groceries at Bingo"
            value={values.title}
            onChangeText={(text) => set('title', text)}
            error={shown.title}
            autoCapitalize="sentences"
            returnKeyType="next"
            submitBehavior="submit" // Next keeps the keyboard open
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
          {/* last in the chain: the iOS number keypad has no Next key */}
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

          {/* the switch shows the optional note field only when it is on */}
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
            disabled={saving} // cannot be pressed again while saving
            style={[styles.button, { backgroundColor: theme.primary }]}
          >
            {saving ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text style={{ color: theme.onPrimary, fontWeight: 'bold' }}>Save</Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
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
