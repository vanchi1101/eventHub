import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EventCard } from '@/components/EventCard';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useApp } from '@/context/AppContext';
import { ORGANIZERS } from '@/data/mockData';
import { Colors, FontFamily, Radius } from '@/theme';

type OrganizerTab = 'about' | 'event' | 'reviews';

export default function OrganizerProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const {
    events,
    bookmarkedIds,
    toggleBookmark,
    followedOrganizerIds,
    toggleFollowOrganizer,
  } = useApp();

  const [activeTab, setActiveTab] = useState<OrganizerTab>('event');
  const [expandedAbout, setExpandedAbout] = useState(false);

  const organizer = ORGANIZERS[id ?? ''] ?? ORGANIZERS['org-david'];
  const isFollowing = followedOrganizerIds.includes(organizer.id);

  const hostedEvents = useMemo(
    () => events.filter((e) => e.organizerId === organizer.id),
    [events, organizer.id]
  );

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}>
      <ScreenHeader
        rightSlot={
          <TouchableOpacity
            onPress={() =>
              Alert.alert(organizer.name, 'Verified EventHub Organizer')
            }
          >
            <Ionicons name="ellipsis-vertical" size={20} color={Colors.title} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom + 24, 34) },
        ]}
      >
        <View style={styles.profileTop}>
          <Image source={{ uri: organizer.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{organizer.name}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBlock}>
              <Text style={styles.statValue}>{organizer.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBlock}>
              <Text style={styles.statValue}>
                {organizer.followers + (isFollowing ? 1 : 0)}
              </Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          <View style={styles.actionButtonsRow}>
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => toggleFollowOrganizer(organizer.id)}
              style={[styles.followBtn, isFollowing && styles.followingBtn]}
            >
              <Ionicons
                name={isFollowing ? 'checkmark' : 'person-add-outline'}
                size={19}
                color={isFollowing ? Colors.primary : Colors.white}
              />
              <Text style={[styles.followBtnText, isFollowing && { color: Colors.primary }]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() =>
                Alert.alert('Message Organizer', `Start a chat with ${organizer.name}.`)
              }
              style={styles.messageBtn}
            >
              <Ionicons name="chatbubble-outline" size={19} color={Colors.primary} />
              <Text style={styles.messageBtnText}>Messages</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs: ABOUT / EVENT / REVIEWS */}
        <View style={styles.tabsRow}>
          {(['about', 'event', 'reviews'] as const).map((tabKey) => {
            const active = activeTab === tabKey;
            const label =
              tabKey === 'about' ? 'ABOUT' : tabKey === 'event' ? 'EVENT' : 'REVIEWS';
            return (
              <TouchableOpacity
                key={tabKey}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tabKey)}
                style={styles.tabBtn}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {label}
                </Text>
                {active && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Tab Body */}
        {activeTab === 'about' && (
          <View style={styles.tabBody}>
            <Text style={styles.aboutText} numberOfLines={expandedAbout ? undefined : 4}>
              {organizer.about}
            </Text>
            <TouchableOpacity onPress={() => setExpandedAbout((v) => !v)}>
              <Text style={styles.readMore}>
                {expandedAbout ? 'Read Less' : 'Read More'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === 'event' && (
          <View style={[styles.tabBody, { gap: 14 }]}>
            {hostedEvents.map((evt) => (
              <EventCard
                key={evt.id}
                event={evt}
                variant="compact"
                bookmarked={bookmarkedIds.includes(evt.id)}
                onPress={() => router.push(`/event/${evt.id}`)}
                onToggleBookmark={() => toggleBookmark(evt.id)}
              />
            ))}
          </View>
        )}

        {activeTab === 'reviews' && (
          <View style={[styles.tabBody, { gap: 20 }]}>
            {organizer.reviews.map((rev) => (
              <View key={rev.id} style={styles.reviewRow}>
                <Image source={{ uri: rev.reviewerAvatar }} style={styles.reviewAvatar} />
                <View style={styles.reviewContent}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewerName}>{rev.reviewerName}</Text>
                    <Text style={styles.reviewDate}>{rev.date}</Text>
                  </View>
                  <View style={styles.starsRow}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Ionicons
                        key={star}
                        name={star <= rev.rating ? 'star' : 'star-outline'}
                        size={14}
                        color="#FBBE47"
                      />
                    ))}
                  </View>
                  <Text style={styles.reviewComment}>{rev.comment}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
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
    paddingHorizontal: 22,
  },
  profileTop: {
    alignItems: 'center',
    marginTop: 6,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.surfaceAlt,
  },
  name: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    lineHeight: 32,
    color: Colors.title,
    marginTop: 14,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  statBlock: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statValue: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.title,
  },
  statLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.subText,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#DDDDDD',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 22,
    width: '100%',
  },
  followBtn: {
    flex: 1,
    height: 50,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  followingBtn: {
    backgroundColor: Colors.primaryTint,
  },
  followBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.white,
  },
  messageBtn: {
    flex: 1,
    height: 50,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  messageBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.primary,
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
    paddingHorizontal: 8,
  },
  tabBtn: {
    alignItems: 'center',
    paddingBottom: 10,
    minWidth: 74,
  },
  tabText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    letterSpacing: 0.2,
    color: Colors.subText,
  },
  tabTextActive: {
    color: Colors.primary,
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 58,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.primary,
  },
  tabBody: {
    paddingTop: 20,
  },
  aboutText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    lineHeight: 26,
    color: Colors.paragraph,
  },
  readMore: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.primary,
    marginTop: 6,
  },
  reviewRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  reviewAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.surfaceAlt,
  },
  reviewContent: {
    flex: 1,
    marginLeft: 14,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reviewerName: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: '#000000',
  },
  reviewDate: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: '#ADAFBB',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 3,
    marginVertical: 6,
  },
  reviewComment: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 23,
    color: Colors.paragraph,
  },
});
