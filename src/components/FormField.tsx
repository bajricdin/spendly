import type { Ref } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { TextInputInstance, TextInputProps } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// All normal TextInput props (value, onChangeText, keyboardType...) PLUS our own three.
type FormFieldProps = TextInputProps & {
  label: string;
  error?: string; // shown in red under the field when there is a problem
  ref?: Ref<TextInputInstance>; // lets the form focus this field from code (the Next key)
};

// One labelled text field of a form, with an optional error message.
export default function FormField({ label, error, ref, ...inputProps }: FormFieldProps) {
  const theme = useTheme();

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <TextInput
        ref={ref}
        // colours set here so the text is readable in dark mode too
        placeholderTextColor={theme.muted}
        style={[
          styles.input,
          { color: theme.text, backgroundColor: theme.card },
          { borderColor: error ? theme.danger : theme.border }, // red border on error
        ]}
        {...inputProps} // pass on everything else (value, onChangeText, keyboardType...)
      />
      {error ? <Text style={[styles.error, { color: theme.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: Spacing.xs },
  label: { fontSize: FontSize.small, fontWeight: 'bold' },
  input: {
    minHeight: 48, // big enough to tap easily
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderRadius: Radius.sm,
    fontSize: FontSize.body,
  },
  error: { fontSize: FontSize.small },
});
