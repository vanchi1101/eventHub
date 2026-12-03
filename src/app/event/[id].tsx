import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AvatarStack } from '@/components/AvatarStack';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useApp } from '@/context/AppContext';
import { ORGANIZERS } from '@/data/mockData';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const {
    events,
    bookmarkedIds,
    bookedEventIds,
    followedOrganizerIds,
    toggleBookmark,
    bookTicket,
    toggleFollowOrganizer,
    setInviteModalOpen,
    setShareModalEventId,
  } = useApp();

  const [expanded, setExpanded] = useState(false);

  const event = events.find((e) => e.id === id) ?? events[0];
  const organizer = ORGANIZERS[event.organizerId] ?? ORGANIZERS['org-ashfak'];
  const isBookmarked = bookmarkedIds.includes(event.id);
  const isBooked = bookedEventIds.includes(event.id);
  const isFollowing = followedOrganizerIds.includes(organizer.id);

  const handleBuyTicket = () => {
    if (isBooked) {
      Alert.alert('Ticket Confirmed', `You already have a ticket for "${event.title}".`);
      return;
    }
    bookTicket(event.id);
    Alert.alert(
      'Booking Confirmed!',
      `Your ticket ($${event.price}) for "${event.title}" has been added to Events.`
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom + 104, 124) }}
      >
        {/* Hero Image + Overlay Header */}
        <View style={styles.heroWrap}>
          <Image source={{ uri: event.image }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.62)', 'rgba(0,0,0,0)']}
            style={styles.heroGradient}
          />

          <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 6, 26) }]}>
            <View style={styles.topLeft}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.back()}
                style={styles.iconBtn}
              >
                <Ionicons name="arrow-back" size={23} color={Colors.white} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Event Details</Text>
            </View>

            <View style={styles.topActions}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setShareModalEventId(event.id)}
                style={styles.glassBtn}
              >
                <Ionicons name="share-social-outline" size={18} color={Colors.white} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => toggleBookmark(event.id)}
                style={styles.glassBtn}
              >
                <Ionicons
                  name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={18}
                  color={Colors.white}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Floating Attendee Pill */}
        <View style={styles.floatingPill}>
          <AvatarStack
            avatars={event.attendeeAvatars}
            goingCount={event.goingCount}
            size={34}
            labelSize={15}
          />
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setInviteModalOpen(true)}
            style={styles.inviteBtn}
          >
            <Text style={styles.inviteText}>Invite</Text>
          </TouchableOpacity>
        </View>

        {/* Content Body */}
        <View style={styles.body}>
          <Text style={styles.title}>{event.title}</Text>

          {/* Date & Time Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="calendar" size={22} color={Colors.primary} />
            </View>
            <View style={styles.infoTextCol}>
              <Text style={styles.infoPrimary}>{event.fullDate}</Text>
              <Text style={styles.infoSecondary}>{event.timeRange}</Text>
            </View>
          </View>

          {/* Location Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="location" size={22} color={Colors.primary} />
            </View>
            <View style={styles.infoTextCol}>
              <Text style={styles.infoPrimary}>{event.venue}</Text>
              <Text style={styles.infoSecondary}>{event.location}</Text>
            </View>
          </View>

          {/* Organizer Row */}
          <View style={styles.organizerRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push(`/organizer/${organizer.id}`)}
              style={styles.organizerLeft}
            >
              <Image source={{ uri: organizer.avatar }} style={styles.organizerAvatar} />
              <View style={styles.infoTextCol}>
                <Text style={styles.organizerName}>{organizer.name}</Text>
                <Text style={styles.organizerRole}>{organizer.role}</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => toggleFollowOrganizer(organizer.id)}
              style={[styles.followBtn, isFollowing && styles.followingBtn]}
            >
              <Text style={[styles.followText, isFollowing && styles.followingText]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* About Event */}
          <Text style={styles.aboutHeading}>About Event</Text>
          <Text style={styles.aboutBody} numberOfLines={expanded ? undefined : 3}>
            {event.description}
          </Text>
          <TouchableOpacity onPress={() => setExpanded((v) => !v)}>
            <Text style={styles.readMore}>
              {expanded ? 'Show Less' : 'Read More...'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Sticky Buy Ticket Bar */}
      <LinearGradient
        colors={['rgba(255,255,255,0)', '#FFFFFF', '#FFFFFF']}
        style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom + 12, 22) }]}
      >
        <PrimaryButton
          label={isBooked ? 'TICKET BOOKED' : `BUY TICKET $${event.price}`}
          onPress={handleBuyTicket}
          style={styles.buyBtn}
        />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  heroWrap: {
    height: 244,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 110,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.white,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  glassBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: Colors.glassWhite,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingPill: {
    marginHorizontal: 40,
    marginTop: -30,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FEFEFF',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#5A5A5A',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  inviteBtn: {
    width: 67,
    height: 28,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inviteText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.white,
  },
  body: {
    paddingHorizontal: 24,
    paddingTop: 22,
  },
  title: {
    fontFamily: FontFamily.regular,
    fontSize: 35,
    lineHeight: 43,
    color: Colors.title,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  infoIconBox: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primaryTintLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextCol: {
    flex: 1,
    marginLeft: 14,
  },
  infoPrimary: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    lineHeight: 24,
    color: Colors.title,
  },
  infoSecondary: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    lineHeight: 18,
    color: Colors.subText,
    marginTop: 2,
  },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 24,
  },
  organizerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  organizerAvatar: {
    width: 44,
    height: 44,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surfaceAlt,
  },
  organizerName: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.textDark,
  },
  organizerRole: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.subTextAlt,
    marginTop: 2,
  },
  followBtn: {
    paddingHorizontal: 14,
    height: 28,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  followingBtn: {
    backgroundColor: Colors.primary,
  },
  followText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.primary,
  },
  followingText: {
    color: Colors.white,
  },
  aboutHeading: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    lineHeight: 28,
    color: Colors.title,
    marginBottom: 8,
  },
  aboutBody: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    lineHeight: 28,
    color: Colors.title,
  },
  readMore: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.primary,
    marginTop: 4,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 26,
    paddingHorizontal: 52,
    ...Shadows.card,
  },
  buyBtn: {
    width: '100%',
  },
});
