import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { EventItem } from '@/data/mockData';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';
import { AvatarStack } from './AvatarStack';

interface EventCardProps {
  event: EventItem;
  variant?: 'featured' | 'horizontal' | 'compact';
  bookmarked?: boolean;
  onPress: () => void;
  onToggleBookmark?: () => void;
  style?: ViewStyle;
}

export function EventCard({
  event,
  variant = 'featured',
  bookmarked = false,
  onPress,
  onToggleBookmark,
  style,
}: EventCardProps) {
  if (variant === 'featured') {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        style={[styles.featuredCard, style]}
      >
        <View style={styles.featuredImageWrap}>
          <Image source={{ uri: event.image }} style={styles.featuredImage} />

          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeDay}>{event.badgeDay}</Text>
            <Text style={styles.dateBadgeMonth}>{event.badgeMonth}</Text>
          </View>

          {onToggleBookmark && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onToggleBookmark}
              style={styles.bookmarkBadge}
            >
              <Ionicons
                name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={15}
                color={Colors.coral}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.featuredContent}>
          <Text numberOfLines={1} style={styles.featuredTitle}>
            {event.title}
          </Text>

          <View style={styles.avatarRow}>
            <AvatarStack
              avatars={event.attendeeAvatars}
              goingCount={event.goingCount}
            />
          </View>

          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={14} color="#8D8CA3" />
            <Text numberOfLines={1} style={styles.featuredLocation}>
              {event.location}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.horizontalCard, style]}
    >
      <Image source={{ uri: event.image }} style={styles.horizontalImage} />

      <View style={styles.horizontalBody}>
        <View style={styles.horizontalTopRow}>
          <Text numberOfLines={1} style={styles.horizontalDate}>
            {event.dateLabel}
          </Text>
          {onToggleBookmark && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onToggleBookmark}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={16}
                color={bookmarked ? Colors.coral : '#B5B4C2'}
              />
            </TouchableOpacity>
          )}
        </View>

        <Text numberOfLines={2} style={styles.horizontalTitle}>
          {event.title}
        </Text>

        {variant !== 'compact' && (
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={14} color="#B0B0C0" />
            <Text numberOfLines={1} style={styles.horizontalLocation}>
              {event.location}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  featuredCard: {
    width: 237,
    backgroundColor: Colors.white,
    borderRadius: Radius.card,
    padding: 9,
    paddingBottom: 14,
    marginRight: 16,
    ...Shadows.card,
  },
  featuredImageWrap: {
    height: 131,
    borderRadius: Radius.md,
    overflow: 'hidden',
    backgroundColor: Colors.peach,
    position: 'relative',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 45,
    height: 45,
    borderRadius: Radius.md,
    backgroundColor: Colors.glassBadge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateBadgeDay: {
    fontFamily: FontFamily.bold,
    fontSize: 17,
    lineHeight: 19,
    color: Colors.coral,
  },
  dateBadgeMonth: {
    fontFamily: FontFamily.medium,
    fontSize: 10,
    lineHeight: 12,
    color: Colors.coral,
    textTransform: 'uppercase',
  },
  bookmarkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: Radius.sm,
    backgroundColor: Colors.glassBadge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredContent: {
    paddingHorizontal: 7,
    paddingTop: 12,
  },
  featuredTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    lineHeight: 23,
    color: '#000000',
  },
  avatarRow: {
    marginTop: 9,
    marginBottom: 10,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  featuredLocation: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: '#2B2849',
    opacity: 0.65,
  },
  horizontalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 9,
    minHeight: 108,
    ...Shadows.card,
  },
  horizontalImage: {
    width: 79,
    height: 92,
    borderRadius: Radius.md,
    backgroundColor: Colors.peach,
  },
  horizontalBody: {
    flex: 1,
    marginLeft: 14,
    paddingRight: 4,
    justifyContent: 'center',
  },
  horizontalTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  horizontalDate: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Colors.primary,
    marginRight: 8,
  },
  horizontalTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.title,
    marginBottom: 8,
  },
  horizontalLocation: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Colors.subText,
  },
});
