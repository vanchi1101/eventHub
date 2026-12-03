import React, { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyCalendarIllustration } from '@/components/EmptyIllustration';
import { EventCard } from '@/components/EventCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Shadows } from '@/theme';

export default function EventsScreen() {
  const insets = useSafeAreaInsets();
  const { events, bookmarkedIds, toggleBookmark } = useApp();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [previewEmpty, setPreviewEmpty] = useState(false);

  const displayedEvents = useMemo(() => {
    if (previewEmpty) return [];
    if (tab === 'upcoming') {
      return events.filter((e) => !e.isPast);
    }
    return events.filter((e) => e.isPast);
  }, [events, tab, previewEmpty]);

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}>
      <ScreenHeader
        title="Events"
        showBack={false}
        rightSlot={
          <>
            <TouchableOpacity onPress={() => router.push('/search')}>
              <Ionicons name="search-outline" size={23} color={Colors.title} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setPreviewEmpty((v) => !v)}>
              <Ionicons name="ellipsis-vertical" size={20} color={Colors.title} />
            </TouchableOpacity>
          </>
        }
      />

      {/* Segmented Control: UPCOMING / PAST EVENTS */}
      <View style={styles.segmentWrap}>
        <View style={styles.segmentTrack}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setTab('upcoming')}
            style={[styles.segmentBtn, tab === 'upcoming' && styles.segmentActive]}
          >
            <Text
              style={[
                styles.segmentText,
                tab === 'upcoming' ? styles.segmentTextActive : styles.segmentTextIdle,
              ]}
            >
              UPCOMING
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setTab('past')}
            style={[styles.segmentBtn, tab === 'past' && styles.segmentActive]}
          >
            <Text
              style={[
                styles.segmentText,
                tab === 'past' ? styles.segmentTextActive : styles.segmentTextIdle,
              ]}
            >
              PAST EVENTS
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {displayedEvents.length === 0 ? (
        <View style={styles.emptyWrap}>
          <View style={styles.emptyCenter}>
            <EmptyCalendarIllustration />
            <Text style={styles.emptyTitle}>
              {tab === 'upcoming' ? 'No Upcoming Event' : 'No Past Event'}
            </Text>
            <Text style={styles.emptySubtitle}>
              Explore live concerts, workshops, and community meetups happening around you.
            </Text>
          </View>

          <View style={styles.emptyCta}>
            <PrimaryButton
              label="EXPLORE EVENTS"
              onPress={() => {
                setPreviewEmpty(false);
                router.push('/events-all');
              }}
            />
          </View>
        </View>
      ) : (
        <FlatList
          data={displayedEvents}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  segmentWrap: {
    paddingHorizontal: 42,
    marginTop: 12,
    marginBottom: 18,
  },
  segmentTrack: {
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#F3F3F5',
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  segmentBtn: {
    flex: 1,
    height: '100%',
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    backgroundColor: Colors.white,
    ...Shadows.card,
  },
  segmentText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    letterSpacing: 0.4,
  },
  segmentTextActive: {
    color: Colors.primary,
  },
  segmentTextIdle: {
    color: '#9B9B9B',
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 48,
    paddingBottom: 28,
  },
  emptyCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.title,
    marginTop: 26,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 24,
    color: Colors.subText,
    textAlign: 'center',
  },
  emptyCta: {
    width: '100%',
  },
});
