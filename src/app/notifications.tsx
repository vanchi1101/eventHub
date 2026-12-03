import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyNotificationIllustration } from '@/components/EmptyIllustration';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius } from '@/theme';

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const {
    notifications,
    respondNotification,
    clearNotifications,
    restoreNotifications,
  } = useApp();

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}>
      <ScreenHeader
        title="Notification"
        rightSlot={
          <TouchableOpacity
            onPress={
              notifications.length > 0 ? clearNotifications : restoreNotifications
            }
          >
            <Ionicons name="ellipsis-vertical" size={20} color={Colors.title} />
          </TouchableOpacity>
        }
      />

      {notifications.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyNotificationIllustration />
          <Text style={styles.emptyTitle}>No Notifications!</Text>
          <Text style={styles.emptySub}>
            You’re all caught up. Event invites and organizer updates will appear here.
          </Text>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={restoreNotifications}
            style={styles.restoreBtn}
          >
            <Text style={styles.restoreText}>Show Sample Notifications</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Math.max(insets.bottom + 20, 32) },
          ]}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={item.eventId ? 0.85 : 1}
              onPress={() => {
                if (item.eventId) {
                  router.push(`/event/${item.eventId}`);
                }
              }}
              style={styles.row}
            >
              <Image source={{ uri: item.actorAvatar }} style={styles.avatar} />

              <View style={styles.content}>
                <View style={styles.topLine}>
                  <Text style={styles.messageText} numberOfLines={2}>
                    <Text style={styles.actorName}>{item.actorName} </Text>
                    <Text style={styles.actionText}>
                      {item.actionText}
                      {item.targetText ? ` ${item.targetText}` : ''}
                    </Text>
                  </Text>
                  <Text style={styles.timeText}>{item.timeAgo}</Text>
                </View>

                {item.type === 'invite' && (
                  <View style={styles.actionsRow}>
                    {item.status === 'pending' ? (
                      <>
                        <TouchableOpacity
                          activeOpacity={0.85}
                          onPress={() => respondNotification(item.id, 'rejected')}
                          style={styles.rejectBtn}
                        >
                          <Text style={styles.rejectText}>Reject</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          activeOpacity={0.85}
                          onPress={() => respondNotification(item.id, 'accepted')}
                          style={styles.acceptBtn}
                        >
                          <Text style={styles.acceptText}>Accept</Text>
                        </TouchableOpacity>
                      </>
                    ) : (
                      <View style={styles.statusBadge}>
                        <Ionicons
                          name={
                            item.status === 'accepted'
                              ? 'checkmark-circle'
                              : 'close-circle'
                          }
                          size={15}
                          color={
                            item.status === 'accepted' ? Colors.green : Colors.coral
                          }
                        />
                        <Text
                          style={[
                            styles.statusLabel,
                            {
                              color:
                                item.status === 'accepted'
                                  ? Colors.green
                                  : Colors.coral,
                            },
                          ]}
                        >
                          {item.status === 'accepted'
                            ? 'Invitation Accepted'
                            : 'Invitation Declined'}
                        </Text>
                      </View>
                    )}
                  </View>
                )}
              </View>
            </TouchableOpacity>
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
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: Colors.surfaceAlt,
  },
  content: {
    flex: 1,
    marginLeft: 14,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  messageText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  actorName: {
    fontFamily: FontFamily.medium,
    color: Colors.headingDark,
  },
  actionText: {
    fontFamily: FontFamily.regular,
    color: Colors.paragraph,
  },
  timeText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.paragraph,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 10,
  },
  rejectBtn: {
    width: 96,
    height: 36,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: '#706D6D',
  },
  acceptBtn: {
    width: 96,
    height: 36,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.white,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 42,
    paddingBottom: 40,
  },
  emptyTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 20,
    color: Colors.title,
    marginTop: 22,
    marginBottom: 8,
  },
  emptySub: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 23,
    color: Colors.subText,
    textAlign: 'center',
  },
  restoreBtn: {
    marginTop: 20,
    paddingHorizontal: 18,
    height: 42,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  restoreText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Colors.primary,
  },
});
