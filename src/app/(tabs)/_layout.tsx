import React, { useState } from 'react';
import { Tabs } from 'expo-router/js-tabs';
import { CreateEventModal } from '@/components/CreateEventModal';
import { CustomTabBar } from '@/components/CustomTabBar';

export default function TabsLayout() {
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
        }}
        tabBar={(props) => (
          <CustomTabBar {...props} onPressCreate={() => setCreateOpen(true)} />
        )}
      >
        <Tabs.Screen name="index" options={{ title: 'Explore' }} />
        <Tabs.Screen name="events" options={{ title: 'Events' }} />
        <Tabs.Screen name="map" options={{ title: 'Map' }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      </Tabs>

      <CreateEventModal visible={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  );
}
