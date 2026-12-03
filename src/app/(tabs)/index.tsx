import React, { useMemo } from 'react';
import {
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryPill } from '@/components/CategoryPill';
import { InviteGiftIllustration } from '@/components/EmptyIllustration';
import { EventCard } from '@/components/EventCard';
import { SearchBar } from '@/components/SearchBar';
import { useApp } from '@/context/AppContext';
import { CATEGORIES, LOCATIONS } from '@/data/mockData';
import { Colors, FontFamily, Radius } from '@/theme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const {
    events,
    bookmarkedIds,
    toggleBookmark,
    selectedCategory,
    setSelectedCategory,
    filter,
    applyFilter,
    setDrawerOpen,
    setFilterModalOpen,
    setInviteModalOpen,
    notifications,
  } = useApp();

  const hasPendingNotifs = notifications.some((n) => n.status === 'pending' || n.type === 'invite');

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (selectedCategory && e.category !== selectedCategory) return false;
      if (filter.categories.length > 0 && !filter.categories.includes(e.category)) return false;
      if (filter.timeRange && e.timeBucket !== filter.timeRange) return false;
      if (e.price < filter.priceMin || e.price > filter.priceMax) return false;
      return true;
    });
  }, [events, selectedCategory, filter]);

  const upcomingEvents = useMemo(() => {
    const list = filteredEvents.filter((e) => !e.isPast);
    return list.length > 0 ? list : filteredEvents;
  }, [filteredEvents]);

  const nearbyEvents = useMemo(() => {
    const list = filteredEvents.filter((e) => e.isNearby);
    return list.length > 0 ? list : filteredEvents.slice(0, 3);
  }, [filteredEvents]);

  const cycleLocation = () => {
    const idx = LOCATIONS.indexOf(filter.location);
    const next = LOCATIONS[(idx + 1) % LOCATIONS.length];
    applyFilter({ ...filter, location: next });
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Blue Header */}
        <View style={[styles.header, { paddingTop: Math.max(insets.top + 8, 28) }]}>
          <View style={styles.topRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setDrawerOpen(true)}
              style={styles.menuBtn}
            >
              <Ionicons name="menu" size={26} color={Colors.white} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={cycleLocation}
              style={styles.locationPicker}
            >
              <View style={styles.locationLabelRow}>
                <Text style={styles.locationHint}>Current Location</Text>
                <Ionicons name="caret-down" size={11} color="rgba(255,255,255,0.8)" />
              </View>
              <Text numberOfLines={1} style={styles.locationValue}>
                {filter.location}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push('/notifications')}
              style={styles.bellBtn}
            >
              <Ionicons name="notifications-outline" size={20} color={Colors.white} />
              {hasPendingNotifs && <View style={styles.bellDot} />}
            </TouchableOpacity>
          </View>

          <View style={styles.searchWrap}>
            <SearchBar
              variant="header"
              editable={false}
              onPressInput={() => router.push('/search')}
              onPressFilter={() => setFilterModalOpen(true)}
            />
          </View>
        </View>

        {/* Overlapping Category Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
          style={styles.categoriesStrip}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat.id}
              item={cat}
              selected={selectedCategory === cat.id}
              onPress={() =>
                setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
              }
            />
          ))}
        </ScrollView>

        {/* Upcoming Events Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => router.push('/events-all')}
            style={styles.seeAllRow}
          >
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="caret-forward" size={11} color="#B8B9C7" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={upcomingEvents}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.horizontalList}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              variant="featured"
              bookmarked={bookmarkedIds.includes(item.id)}
              onPress={() => router.push(`/event/${item.id}`)}
              onToggleBookmark={() => toggleBookmark(item.id)}
            />
          )}
        />

        {/* Invite Banner */}
        <View style={styles.inviteBanner}>
          <View style={styles.inviteLeft}>
            <Text style={styles.inviteTitle}>Invite your friends</Text>
            <Text style={styles.inviteSub}>Get $20 for ticket</Text>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setInviteModalOpen(true)}
              style={styles.inviteBtn}
            >
              <Text style={styles.inviteBtnText}>INVITE</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inviteArt}>
            <InviteGiftIllustration />
          </View>
        </View>

        {/* Nearby You Section */}
        <View style={[styles.sectionHeader, { marginTop: 22 }]}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => router.push('/events-all')}
            style={styles.seeAllRow}
          >
            <Text style={styles.seeAllText}>See All</Text>
            <Ionicons name="caret-forward" size={11} color="#B8B9C7" />
          </TouchableOpacity>
        </View>

        <View style={styles.nearbyList}>
          {nearbyEvents.map((item) => (
            <EventCard
              key={item.id}
              event={item}
              variant="horizontal"
              bookmarked={bookmarkedIds.includes(item.id)}
              onPress={() => router.push(`/event/${item.id}`)}
              onToggleBookmark={() => toggleBookmark(item.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  header: {
    backgroundColor: Colors.primaryHeader,
    borderBottomLeftRadius: 33,
    borderBottomRightRadius: 33,
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  menuBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  locationPicker: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 10,
  },
  locationLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationHint: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: 'rgba(255,255,255,0.72)',
  },
  locationValue: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: '#F4F4FE',
    marginTop: 2,
  },
  bellBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#00F8FF',
    borderWidth: 1,
    borderColor: Colors.primaryHeader,
  },
  searchWrap: {
    marginTop: 2,
  },
  categoriesStrip: {
    marginTop: -20,
  },
  categoriesContent: {
    paddingLeft: 24,
    paddingRight: 16,
    paddingVertical: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 14,
    marginBottom: 10,
  },
  sectionTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    lineHeight: 26,
    color: Colors.title,
  },
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.subText,
  },
  horizontalList: {
    paddingLeft: 24,
    paddingRight: 10,
    paddingVertical: 8,
  },
  inviteBanner: {
    marginHorizontal: 24,
    marginTop: 20,
    borderRadius: Radius.lg,
    backgroundColor: Colors.cyanBannerBg,
    paddingLeft: 18,
    paddingRight: 8,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  inviteLeft: {
    flex: 1,
    paddingRight: 6,
  },
  inviteTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    lineHeight: 24,
    color: Colors.title,
  },
  inviteSub: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 20,
    color: Colors.slate,
    marginTop: 2,
    marginBottom: 12,
  },
  inviteBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.cyan,
    borderRadius: Radius.xs,
    paddingHorizontal: 14,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteBtnText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  inviteArt: {
    marginRight: -6,
  },
  nearbyList: {
    paddingHorizontal: 24,
    gap: 14,
  },
});
