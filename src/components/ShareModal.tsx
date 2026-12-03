import React from 'react';
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius } from '@/theme';

const SHARE_CHANNELS: {
  id: string;
  label: string;
  bg: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
}[] = [
  { id: 'copy', label: 'Copy Link', bg: '#EFE9E9', icon: 'copy', iconColor: '#767676' },
  { id: 'whatsapp', label: 'WhatsApp', bg: '#25D366', icon: 'logo-whatsapp', iconColor: '#FFFFFF' },
  { id: 'facebook', label: 'Facebook', bg: '#1877F2', icon: 'logo-facebook', iconColor: '#FFFFFF' },
  { id: 'messenger', label: 'Messenger', bg: '#8B4DFF', icon: 'chatbubble-ellipses', iconColor: '#FFFFFF' },
  { id: 'twitter', label: 'Twitter', bg: '#1DA1F2', icon: 'logo-twitter', iconColor: '#FFFFFF' },
  { id: 'instagram', label: 'Instagram', bg: '#E1306C', icon: 'logo-instagram', iconColor: '#FFFFFF' },
  { id: 'skype', label: 'Skype', bg: '#00AFF0', icon: 'logo-skype', iconColor: '#FFFFFF' },
  { id: 'message', label: 'Message', bg: '#4CD964', icon: 'chatbubble', iconColor: '#FFFFFF' },
];

export function ShareModal() {
  const { shareModalEventId, setShareModalEventId, events } = useApp();
  const insets = useSafeAreaInsets();

  const event = events.find((e) => e.id === shareModalEventId);

  const handleShare = (channelLabel: string) => {
    setShareModalEventId(null);
    Alert.alert(
      channelLabel === 'Copy Link' ? 'Link Copied' : `Shared to ${channelLabel}`,
      event
        ? `"${event.title}" link is ready to share with your friends.`
        : 'Event link copied!'
    );
  };

  return (
    <Modal
      visible={Boolean(shareModalEventId)}
      transparent
      animationType="slide"
      onRequestClose={() => setShareModalEventId(null)}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.backdropTap}
          activeOpacity={1}
          onPress={() => setShareModalEventId(null)}
        />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 22) }]}>
          <View style={styles.handle} />
          <Text style={styles.title}>Share with friends</Text>

          <View style={styles.grid}>
            {SHARE_CHANNELS.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.8}
                onPress={() => handleShare(item.label)}
                style={styles.cell}
              >
                <View style={[styles.iconTile, { backgroundColor: item.bg }]}>
                  <Ionicons name={item.icon} size={22} color={item.iconColor} />
                </View>
                <Text numberOfLines={1} style={styles.cellLabel}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setShareModalEventId(null)}
            style={styles.cancelBtn}
          >
            <Text style={styles.cancelText}>CANCEL</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  backdropTap: {
    flex: 1,
  },
  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.modalTop,
    borderTopRightRadius: Radius.modalTop,
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 26,
    height: 4,
    borderRadius: 2.5,
    backgroundColor: '#D6D6DC',
    marginBottom: 18,
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    lineHeight: 31,
    color: Colors.title,
    marginBottom: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
    marginBottom: 26,
  },
  cell: {
    width: '23%',
    alignItems: 'center',
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  cellLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Colors.paragraph,
    textAlign: 'center',
  },
  cancelBtn: {
    height: 58,
    marginHorizontal: 28,
    borderRadius: Radius.xl + 1,
    backgroundColor: '#EEEEF0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    letterSpacing: 1,
    color: '#484646',
  },
});
