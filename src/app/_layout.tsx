/*
  Navigator tree of Spendly:

  Root Stack (this file)
  ├── (tabs)  – native tab bar, no header of its own
  │   ├── (transactions)  – Stack
  │   │   ├── index               "/"                   list of transactions
  │   │   └── transaction/[id]    "/transaction/2"      details of one transaction
  │   └── stats  – Stack
  │       └── index               "/stats"              statistics
  ├── about               "/about"             covers the tabs
  ├── new-transaction     "/new-transaction"   MODAL, slides up over the tabs
  └── +not-found          any unknown address
*/
import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// The root layout wraps every screen. A Stack shows one screen at a time
// with a header at the top. Its colours now come from the theme.
export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      {/* "auto" = dark status bar icons in light mode, light icons in dark mode */}
      <StatusBar style="auto" />
      <Stack
        // options for EVERY screen in the stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerShadowVisible: false, // no line under the header
          contentStyle: { backgroundColor: theme.background }, // no white flash in dark mode
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Transactions',
            // a link on the right side of the header
            headerRight: () => (
              <Link href="/about" style={{ color: theme.primary, fontSize: FontSize.body }}>
                About
              </Link>
            ),
          }}
        />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        {/* empty title here; the details screen sets the transaction's name itself */}
        <Stack.Screen name="transaction/[id]" options={{ title: '' }} />
      </Stack>
    </>
  );
}
