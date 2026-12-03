import React, { useMemo } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EventCard } from '@/components/EventCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SearchBar } from '@/components/SearchBar';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily } from '@/theme';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const {
    events,
    searchQuery,
    setSearchQuery,
    bookmarkedIds,
    toggleBookmark,
    filter,
    setFilterModalOpen,
  } = useApp();

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((e) => {
      if (filter.categories.length > 0 && !filter.categories.includes(e.category)) return false;
      if (filter.timeRange && e.timeBucket !== filter.timeRange) return false;
      if (e.price < filter.priceMin || e.price > filter.priceMax) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
      );
    });
  }, [events, searchQuery, filter]);

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}>
      <ScreenHeader title="Search" />

      <View style={styles.searchWrap}>
        <SearchBar
          variant="light"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus
          onPressFilter={() => setFilterModalOpen(true)}
        />
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: Math.max(insets.bottom + 20, 32) },
        ]}
        ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="search" size={44} color={Colors.muted} />
            <Text style={styles.emptyTitle}>No events found</Text>
            <Text style={styles.emptySub}>Try adjusting your search or active filters.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <EventCard
            event={item}
            variant="compact"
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
  searchWrap: {
    paddingHorizontal: 18,
    marginTop: 4,
    marginBottom: 14,
  },
  listContent: {
    paddingHorizontal: 24,
  },
  emptyBox: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 8,
  },
  emptyTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: Colors.title,
    marginTop: 6,
  },
  emptySub: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.subText,
  },
});
