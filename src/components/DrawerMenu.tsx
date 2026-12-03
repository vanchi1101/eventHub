import React, { useEffect } from 'react';
import {
  Alert,
  Animated,
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DRAWER_WIDTH = Math.min(SCREEN_WIDTH * 0.72, 275);

export function DrawerMenu() {
  const { drawerOpen, setDrawerOpen, user, unreadMessagesCount, signOut } = useApp();
  const insets = useSafeAreaInsets();
  const [slideAnim] = React.useState(() => new Animated.Value(-DRAWER_WIDTH));
  const [fadeAnim] = React.useState(() => new Animated.Value(0));

  useEffect(() => {
    if (drawerOpen) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 0,
          speed: 18,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(-DRAWER_WIDTH);
      fadeAnim.setValue(0);
    }
  }, [drawerOpen, slideAnim, fadeAnim]);

  const navigateAndClose = (path: string) => {
    setDrawerOpen(false);
    router.push(path as never);
  };

  const menuItems: {
    id: string;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    badge?: number;
    onPress: () => void;
  }[] = [
    {
      id: 'profile',
      label: 'My Profile',
      icon: 'person-outline',
      onPress: () => navigateAndClose('/(tabs)/profile'),
    },
    {
      id: 'message',
      label: 'Message',
      icon: 'chatbubble-ellipses-outline',
      badge: unreadMessagesCount,
      onPress: () => {
        setDrawerOpen(false);
        Alert.alert('Messages', 'You have 3 unread organizer messages.');
      },
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: 'calendar-outline',
      onPress: () => navigateAndClose('/(tabs)/events'),
    },
    {
      id: 'bookmark',
      label: 'Bookmark',
      icon: 'bookmark-outline',
      onPress: () => navigateAndClose('/events-all?filter=bookmarked'),
    },
    {
      id: 'contact',
      label: 'Contact Us',
      icon: 'mail-outline',
      onPress: () => {
        setDrawerOpen(false);
        Alert.alert('Contact EventHub', 'Support team: support@eventhub.app');
      },
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings-outline',
      onPress: () => {
        setDrawerOpen(false);
        Alert.alert('Settings', 'Notifications, location & language preferences are up to date.');
      },
    },
    {
      id: 'help',
      label: 'Helps & FAQs',
      icon: 'help-circle-outline',
      onPress: () => {
        setDrawerOpen(false);
        Alert.alert('Helps & FAQs', 'Tickets are delivered digitally right after booking.');
      },
    },
    {
      id: 'signout',
      label: 'Sign Out',
      icon: 'log-out-outline',
      onPress: () => {
        signOut();
        router.replace('/(auth)/sign-in');
      },
    },
  ];

  return (
    <Modal
      visible={drawerOpen}
      transparent
      animationType="none"
      onRequestClose={() => setDrawerOpen(false)}
    >
      <View style={styles.root}>
        <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setDrawerOpen(false)}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.drawer,
            {
              width: DRAWER_WIDTH,
              paddingTop: Math.max(insets.top + 16, 44),
              paddingBottom: Math.max(insets.bottom + 18, 28),
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <View>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigateAndClose('/(tabs)/profile')}
              style={styles.userBlock}
            >
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
              <Text numberOfLines={1} style={styles.userName}>
                {user.name}
              </Text>
            </TouchableOpacity>

            <View style={styles.menuList}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.75}
                  onPress={item.onPress}
                  style={styles.menuItem}
                >
                  <View style={styles.iconSlot}>
                    <Ionicons name={item.icon} size={22} color="#767676" />
                    {item.badge ? (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.badge}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              setDrawerOpen(false);
              Alert.alert('EventHub Pro', 'Unlock VIP pre-sale tickets and zero booking fees.');
            }}
            style={styles.upgradeBtn}
          >
            <Ionicons name="ribbon" size={18} color="#00D7E3" />
            <Text style={styles.upgradeText}>Upgrade Pro</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(18, 13, 38, 0.25)',
  },
  drawer: {
    height: '100%',
    backgroundColor: Colors.white,
    paddingHorizontal: 26,
    justifyContent: 'space-between',
    borderTopRightRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 8, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 16,
  },
  userBlock: {
    marginBottom: 32,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surfaceAlt,
    marginBottom: 14,
  },
  userName: {
    fontFamily: FontFamily.medium,
    fontSize: 19,
    lineHeight: 25,
    color: '#000000',
  },
  menuList: {
    gap: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconSlot: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F68D5E',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    fontFamily: FontFamily.bold,
    fontSize: 10,
    color: Colors.white,
  },
  menuLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    lineHeight: 22,
    color: '#000000',
  },
  upgradeBtn: {
    alignSelf: 'flex-start',
    height: 46,
    paddingHorizontal: 18,
    borderRadius: Radius.md,
    backgroundColor: 'rgba(0, 248, 255, 0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  upgradeText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: '#00D7E3',
  },
});
