import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FRIENDS } from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius } from '@/theme';
import { PrimaryButton } from './PrimaryButton';

export function InviteFriendModal() {
  const { inviteModalOpen, setInviteModalOpen } = useApp();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(
    FRIENDS.filter((f) => f.selectedByDefault).map((f) => f.id)
  );

  const filteredFriends = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FRIENDS;
    return FRIENDS.filter((f) => f.name.toLowerCase().includes(q));
  }, [query]);

  const toggleFriend = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleInvite = () => {
    setInviteModalOpen(false);
    Alert.alert(
      'Invitations Sent',
      `Invited ${selectedIds.length} friend${selectedIds.length === 1 ? '' : 's'} to EventHub!`
    );
  };

  return (
    <Modal
      visible={inviteModalOpen}
      transparent
      animationType="slide"
      onRequestClose={() => setInviteModalOpen(false)}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.backdropTap}
          activeOpacity={1}
          onPress={() => setInviteModalOpen(false)}
        />
        <View style={styles.sheetShadowLayer} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 18) }]}>
          <View style={styles.handle} />
          <Text style={styles.title}>Invite Friend</Text>

          <View style={styles.searchBox}>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search"
              placeholderTextColor="#9A9EAD"
              style={styles.searchInput}
            />
            <Ionicons name="search" size={20} color={Colors.primary} />
          </View>

          <FlatList
            data={filteredFriends}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const selected = selectedIds.includes(item.id);
              return (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => toggleFriend(item.id)}
                  style={styles.row}
                >
                  <Image source={{ uri: item.avatar }} style={styles.avatar} />
                  <View style={styles.info}>
                    <Text numberOfLines={1} style={styles.name}>
                      {item.name}
                    </Text>
                    <Text numberOfLines={1} style={styles.followers}>
                      {item.followersLabel}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.checkCircle,
                      selected ? styles.checkSelected : styles.checkIdle,
                    ]}
                  >
                    <Ionicons name="checkmark" size={13} color={Colors.white} />
                  </View>
                </TouchableOpacity>
              );
            }}
          />

          <View style={styles.ctaWrap}>
            <PrimaryButton
              label={`INVITE${selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}`}
              onPress={handleInvite}
              style={styles.inviteBtn}
            />
          </View>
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
    height: 70,
  },
  sheetShadowLayer: {
    height: 12,
    marginHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.45)',
    borderTopLeftRadius: Radius.modalTop,
    borderTopRightRadius: Radius.modalTop,
    marginBottom: -10,
  },
  sheet: {
    flex: 1,
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.modalTop,
    borderTopRightRadius: Radius.modalTop,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 26,
    height: 4,
    borderRadius: 2.5,
    backgroundColor: 'rgba(178, 178, 178, 0.5)',
    marginBottom: 14,
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    lineHeight: 31,
    color: Colors.title,
    marginBottom: 16,
  },
  searchBox: {
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#EDEDED',
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.title,
  },
  listContent: {
    paddingBottom: 88,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: Colors.surfaceAlt,
  },
  info: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
  },
  name: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.title,
  },
  followers: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.subText,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSelected: {
    backgroundColor: Colors.primary,
  },
  checkIdle: {
    backgroundColor: '#E2E2E2',
  },
  ctaWrap: {
    position: 'absolute',
    left: 44,
    right: 44,
    bottom: 20,
  },
  inviteBtn: {
    width: '100%',
  },
});
