import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from '@/hooks/use-theme';

// The tab bar at the bottom. NativeTabs uses the phone's real (native) tab bar.
// Each Trigger's "name" must match a folder inside (tabs).
export default function TabsLayout() {
  const theme = useTheme();

  return (
    <NativeTabs backgroundColor={theme.background} tintColor={theme.primary}>
      <NativeTabs.Trigger name="(transactions)">
        <NativeTabs.Trigger.Label>Transactions</NativeTabs.Trigger.Label>
        {/* sf = icon name on iOS (SF Symbols), md = icon name on Android (Material) */}
        <NativeTabs.Trigger.Icon sf="list.bullet" md="list" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Statistics</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
