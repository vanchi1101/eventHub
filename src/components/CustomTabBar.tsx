import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontFamily, Shadows } from '@/theme';

interface CustomTabBarProps extends BottomTabBarProps {
  onPressCreate: () => void;
}

const TAB_CONFIG: Record<
  string,
  { label: string; activeIcon: keyof typeof Ionicons.glyphMap; inactiveIcon: keyof typeof Ionicons.glyphMap }
> = {
  index: { label: 'Explore', activeIcon: 'compass', inactiveIcon: 'compass-outline' },
  events: { label: 'Events', activeIcon: 'calendar', inactiveIcon: 'calendar-outline' },
  map: { label: 'Map', activeIcon: 'location', inactiveIcon: 'location-outline' },
  profile: { label: 'Profile', activeIcon: 'person', inactiveIcon: 'person-outline' },
};

export function CustomTabBar({
  state,
  emitter,
  navigateToTab,
  onPressCreate,
}: CustomTabBarProps) {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, Platform.OS === 'ios' ? 14 : 10);

  const leftRoutes = state.routes.slice(0, 2);
  const rightRoutes = state.routes.slice(2, 4);

  const renderTab = (route: (typeof state.routes)[number], index: number) => {
    const isFocused = state.index === index;
    const config = TAB_CONFIG[route.name] ?? {
      label: route.name,
      activeIcon: 'ellipse',
      inactiveIcon: 'ellipse-outline',
    };

    const onPress = () => {
      const event = emitter.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      });
      if (!isFocused && !event.defaultPrevented) {
        navigateToTab(route.key);
      }
    };

    return (
      <TouchableOpacity
        key={route.key}
        activeOpacity={0.8}
        onPress={onPress}
        style={styles.tabItem}
      >
        <Ionicons
          name={isFocused ? config.activeIcon : config.inactiveIcon}
          size={22}
          color={isFocused ? Colors.primary : '#B7BAC6'}
        />
        <Text
          numberOfLines={1}
          style={[
            styles.tabLabel,
            { color: isFocused ? Colors.primary : '#9DA0AE' },
          ]}
        >
          {config.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.wrapper, { paddingBottom: bottomPad }]}>
      <View style={styles.row}>
        <View style={styles.sideGroup}>
          {leftRoutes.map((r, i) => renderTab(r, i))}
        </View>

        <View style={styles.centerSlot}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={onPressCreate}
            style={styles.fab}
          >
            <View style={styles.fabInnerBox}>
              <Ionicons name="add" size={18} color={Colors.primary} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.sideGroup}>
          {rightRoutes.map((r, i) => renderTab(r, i + 2))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.white,
    paddingTop: 10,
    ...Shadows.tabBar,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
  },
  sideGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 56,
    gap: 4,
  },
  tabLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    lineHeight: 15,
  },
  centerSlot: {
    width: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
    ...Shadows.primaryButton,
  },
  fabInnerBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
