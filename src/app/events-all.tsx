import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EventCard } from '@/components/EventCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily } from '@/theme';

export default function SeeAllEventsScreen() {
  const { filter: routeFilter } = useLocalSearchParams<{ filter?: string }>();
  const insets = useSafeAreaInsets();
  const { events, bookmarkedIds, toggleBookmark, setFilterModalOpen, filter } = useApp();

  const isBookmarkMode = routeFilter === 'bookmarked';

  const list = useMemo(() => {
    return events.filter((e) => {
      if (isBookmarkMode && !bookmarkedIds.includes(e.id)) return false;
      if (filter.categories.length > 0 && !filter.categories.includes(e.category)) return false;
      if (filter.timeRange && e.timeBucket !== filter.timeRange) return false;
      if (e.price < filter.priceMin || e.price > filter.priceMax) return false;
      return true;
    });
  }, [events, isBookmarkMode, bookmarkedIds, filter]);

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}>
      <ScreenHeader
        title={isBookmarkMode ? 'Bookmarks' : 'Events'}
        rightSlot={
          <>
            <TouchableOpacity onPress={() => router.push('/search')}>
              <Ionicons name="search-outline" size={23} color={Colors.title} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setFilterModalOpen(true)}>
              <Ionicons name="ellipsis-vertical" size={20} color={Colors.title} />
            </TouchableOpacity>
          </>
        }
      />

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: Math.max(insets.bottom + 20, 32) },
        ]}
        ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="bookmark-outline" size={44} color={Colors.muted} />
            <Text style={styles.emptyText}>
              {isBookmarkMode ? 'No saved events yet' : 'No events match your filters'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <EventCard
            event={item}
            variant="horizontal"
            bookmarked={bookmarkedIds.includes(item.id)}
            onPress={() => router.push(`/event/${item.id}`)}
            onToggleBookmark={() => toggleBookmark(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 90,
    gap: 12,
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.subText,
  },
});
