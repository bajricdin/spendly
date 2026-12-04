import { Link, Stack } from 'expo-router';
import { FontSize } from '@/constants/theme';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

// When /transaction/2 is opened directly, put the list underneath it, so "back" works.
export const unstable_settings = {
  anchor: 'index',
};

// The Stack inside the Transactions tab: the list and the details screen.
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
          // opens the modal screen
          headerRight: () => (
            <Link href="/new-transaction" style={linkStyle}>
              Add
            </Link>
          ),
        }}
      />
      {/* empty title here; the details screen sets the transaction's name itself */}
      <Stack.Screen name="transaction/[id]" options={{ title: '' }} />
    </Stack>
  );
}
