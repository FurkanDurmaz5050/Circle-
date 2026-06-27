import { Redirect, Tabs } from 'expo-router';

import { BottomNav } from '@/components/app/bottom-nav';
import { useIntention } from '@/lib/store';

export default function AppLayout() {
  const onboarded = useIntention((s) => s.onboarded);

  if (!onboarded) return <Redirect href="/welcome" />;

  return (
    <Tabs
      tabBar={(props) => <BottomNav {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: '#08051f' },
      }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="rituals" />
      <Tabs.Screen name="globe" />
      <Tabs.Screen name="tree" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
