import React, { useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { CategoryPill } from '@/components/CategoryPill';
import { EventCard } from '@/components/EventCard';
import { useApp } from '@/context/AppContext';
import { CATEGORIES, CategoryId, EventItem } from '@/data/mockData';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const PIN_META: Record<CategoryId, { color: string; icon: keyof typeof Ionicons.glyphMap }> = {
  sports: { color: Colors.coral, icon: 'basketball' },
  music: { color: Colors.primary, icon: 'musical-notes' },
  food: { color: Colors.green, icon: 'restaurant' },
  art: { color: Colors.skyBlue, icon: 'color-palette' },
};

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const {
    events,
    bookmarkedIds,
    toggleBookmark,
    setFilterModalOpen,
    filter,
  } = useApp();

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [selectedId, setSelectedId] = useState<string>(events[1]?.id ?? events[0]?.id);
  const carouselRef = useRef<FlatList<EventItem>>(null);

  const visibleEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (activeCategory && e.category !== activeCategory) return false;
      if (filter.categories.length > 0 && !filter.categories.includes(e.category)) return false;
      if (q && !e.title.toLowerCase().includes(q) && !e.location.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [events, activeCategory, filter, query]);

  const handleSelectPin = (eventId: string, index: number) => {
    setSelectedId(eventId);
    carouselRef.current?.scrollToIndex({ index, animated: true });
  };

  return (
    <View style={styles.root}>
      {/* Vector Neighborhood Map Background */}
      <View style={styles.mapCanvas}>
        <Svg width="100%" height="100%" viewBox="0 0 375 812" preserveAspectRatio="none">
          {/* Park & water blocks */}
          <Path d="M0 160 L120 140 L140 280 L0 310 Z" fill="#EFF1F6" />
          <Path d="M220 260 L375 230 L375 410 L240 430 Z" fill="#EFF1F6" />
          <Path d="M20 470 L170 440 L190 610 L10 640 Z" fill="#EFF1F6" />
          {/* Major Roads */}
          <Path d="M115 0 L125 812" stroke="#FFFFFF" strokeWidth="14" />
          <Path d="M0 245 L375 215" stroke="#FFFFFF" strokeWidth="10" />
          <Path d="M60 320 L375 490" stroke="#FFFFFF" strokeWidth="12" />
          <Path d="M0 575 L375 565" stroke="#FFFFFF" strokeWidth="10" />
          <Path d="M250 110 L315 812" stroke="#FFFFFF" strokeWidth="9" />
          <Path d="M10 110 Q180 170 375 115" stroke="#FFFFFF" strokeWidth="8" fill="none" />
        </Svg>

        <Text style={[styles.streetLabel, { top: '23%', left: '22%', transform: [{ rotate: '86deg' }] }]}>
          164th Ave NE
        </Text>
        <Text style={[styles.streetLabel, { top: '44%', left: '34%', transform: [{ rotate: '26deg' }] }]}>
          Northup Way
        </Text>
        <Text style={[styles.districtLabel, { top: '38%', right: 16 }]}>
          NORTHEAST{'\n'}BELLEVUE
        </Text>
        <Text style={[styles.streetLabel, { bottom: '28%', left: '46%' }]}>
          NE 8th St
        </Text>

        {/* Interactive Event Map Pins */}
        {visibleEvents.slice(0, 6).map((evt, index) => {
          const meta = PIN_META[evt.category];
          const isSelected = evt.id === selectedId;
          return (
            <TouchableOpacity
              key={evt.id}
              activeOpacity={0.9}
              onPress={() => handleSelectPin(evt.id, index)}
              style={[
                styles.pinWrapper,
                {
                  left: `${evt.mapCoords.xPercent}%`,
                  top: `${evt.mapCoords.yPercent}%`,
                },
              ]}
            >
              <View style={[styles.pinBox, isSelected && styles.pinBoxActive]}>
                <View style={[styles.pinInner, { backgroundColor: meta.color }]}>
                  <Ionicons name={meta.icon} size={17} color={Colors.white} />
                </View>
              </View>
              <View style={styles.pinTail} />
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Top Overlay: Search & Location Target + Category Chips */}
      <View style={[styles.topOverlay, { paddingTop: Math.max(insets.top + 8, 22) }]}>
        <View style={styles.searchRow}>
          <View style={styles.searchCard}>
            <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
              <Ionicons name="chevron-back" size={20} color={Colors.title} />
            </TouchableOpacity>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="#9A9EAD"
              style={styles.searchInput}
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              setActiveCategory(null);
              setQuery('');
              if (visibleEvents[0]) {
                setSelectedId(visibleEvents[0].id);
              }
            }}
            style={styles.gpsBtn}
          >
            <Ionicons name="locate" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chipsContent}
          renderItem={({ item }) => (
            <CategoryPill
              item={item}
              variant="white"
              selected={activeCategory === item.id}
              onPress={() =>
                setActiveCategory(activeCategory === item.id ? null : item.id)
              }
            />
          )}
        />
      </View>

      {/* Bottom Floating Filter FAB + Event Preview Carousel */}
      <View style={styles.bottomOverlay}>
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => setFilterModalOpen(true)}
          style={styles.filterFab}
        >
          <View style={styles.filterFabInner}>
            <Ionicons name="filter" size={18} color={Colors.white} />
          </View>
        </TouchableOpacity>

        <FlatList
          ref={carouselRef}
          data={visibleEvents}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={SCREEN_WIDTH - 40}
          decelerationRate="fast"
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.carouselContent}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              variant="horizontal"
              bookmarked={bookmarkedIds.includes(item.id)}
              onPress={() => router.push(`/event/${item.id}`)}
              onToggleBookmark={() => toggleBookmark(item.id)}
              style={{
                width: SCREEN_WIDTH - 54,
                marginRight: 14,
                borderWidth: item.id === selectedId ? 1.5 : 0,
                borderColor: Colors.primary,
              }}
            />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  mapCanvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#F5F6FA',
  },
  streetLabel: {
    position: 'absolute',
    fontFamily: FontFamily.medium,
    fontSize: 10,
    color: '#9EA4B0',
  },
  districtLabel: {
    position: 'absolute',
    fontFamily: FontFamily.bold,
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: 1.4,
    color: '#8D93A2',
    textAlign: 'center',
  },
  pinWrapper: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -22 }, { translateY: -44 }],
  },
  pinBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.white,
    padding: 5,
    ...Shadows.card,
  },
  pinBoxActive: {
    borderWidth: 2,
    borderColor: Colors.primary,
    transform: [{ scale: 1.12 }],
  },
  pinInner: {
    flex: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.white,
    marginTop: -1,
  },
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    gap: 12,
  },
  searchCard: {
    flex: 1,
    height: 50,
    borderRadius: Radius.lg,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...Shadows.card,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.title,
  },
  gpsBtn: {
    width: 50,
    height: 50,
    borderRadius: Radius.lg,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.card,
  },
  chipsContent: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 8,
  },
  bottomOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
  },
  filterFab: {
    alignSelf: 'flex-end',
    marginRight: 24,
    marginBottom: 14,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.card,
  },
  filterFabInner: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carouselContent: {
    paddingHorizontal: 24,
    paddingVertical: 4,
  },
});
