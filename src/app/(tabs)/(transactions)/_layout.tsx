import { Link, Stack } from 'expo-router';
import { FontSize } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  anchor: 'index',
};

export default function TransactionsLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();
  const linkStyle = { color: theme.primary, fontSize: FontSize.body };

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Transactions',
          headerLeft: () => (
            <Link href="/about" style={linkStyle}>
              About
            </Link>
          ),
          headerRight: () => (
            <Link href="/new-transaction" style={linkStyle}>
              Add
            </Link>
          ),
        }}
      />
      <Stack.Screen name="transaction/[id]" options={{ title: '' }} />
    </Stack>
  );
}
