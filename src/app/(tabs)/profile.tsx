import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useApp } from '@/context/AppContext';
import { ALL_INTEREST_TAGS } from '@/data/mockData';
import { Colors, FontFamily, Radius } from '@/theme';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, updateUserProfile } = useApp();
  const [expandedBio, setExpandedBio] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [interestsOpen, setInterestsOpen] = useState(false);

  const [draftName, setDraftName] = useState(user.name);
  const [draftAbout, setDraftAbout] = useState(user.about);

  const activeTags = ALL_INTEREST_TAGS.filter((t) => user.interests.includes(t.id));

  const toggleInterest = (id: string) => {
    const exists = user.interests.includes(id);
    const next = exists
      ? user.interests.filter((item) => item !== id)
      : [...user.interests, id];
    updateUserProfile({ interests: next });
  };

  return (
    <View style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}>
      <ScreenHeader title="Profile" showBack={false} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.profileTop}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBlock}>
              <Text style={styles.statValue}>{user.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBlock}>
              <Text style={styles.statValue}>{user.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              setDraftName(user.name);
              setDraftAbout(user.about);
              setEditOpen(true);
            }}
            style={styles.editBtn}
          >
            <Ionicons name="create-outline" size={20} color={Colors.primary} />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* About Me */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text numberOfLines={expandedBio ? undefined : 3} style={styles.aboutText}>
            {user.about}
          </Text>
          <TouchableOpacity onPress={() => setExpandedBio((v) => !v)}>
            <Text style={styles.readMore}>
              {expandedBio ? 'Read Less ▲' : 'Read More ⌄'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Interest */}
        <View style={styles.section}>
          <View style={styles.interestHeader}>
            <Text style={styles.sectionTitle}>Interest</Text>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setInterestsOpen(true)}
              style={styles.changeBtn}
            >
              <Ionicons name="pencil" size={12} color={Colors.primary} />
              <Text style={styles.changeText}>CHANGE</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tagsWrap}>
            {activeTags.map((tag) => (
              <View key={tag.id} style={[styles.tagChip, { backgroundColor: tag.color }]}>
                <Text style={styles.tagText}>{tag.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setEditOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              value={draftName}
              onChangeText={setDraftName}
              style={styles.input}
            />
            <Text style={styles.inputLabel}>About Me</Text>
            <TextInput
              value={draftAbout}
              onChangeText={setDraftAbout}
              multiline
              style={[styles.input, styles.textArea]}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => setEditOpen(false)}
                style={styles.modalCancel}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <PrimaryButton
                label="SAVE"
                showArrow={false}
                onPress={() => {
                  updateUserProfile({
                    name: draftName.trim() || user.name,
                    about: draftAbout.trim() || user.about,
                  });
                  setEditOpen(false);
                }}
                style={{ flex: 1, height: 48 }}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Interest Picker Modal */}
      <Modal
        visible={interestsOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setInterestsOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select Interests</Text>
            <View style={styles.tagsWrap}>
              {ALL_INTEREST_TAGS.map((tag) => {
                const selected = user.interests.includes(tag.id);
                return (
                  <TouchableOpacity
                    key={tag.id}
                    onPress={() => toggleInterest(tag.id)}
                    style={[
                      styles.tagChip,
                      {
                        backgroundColor: selected ? tag.color : '#F3F4F8',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.tagText,
                        { color: selected ? Colors.white : Colors.paragraph },
                      ]}
                    >
                      {tag.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <PrimaryButton
              label="DONE"
              showArrow={false}
              onPress={() => setInterestsOpen(false)}
              style={{ marginTop: 22, height: 50 }}
            />
          </View>
        </View>
      </Modal>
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
    paddingBottom: 32,
  },
  profileTop: {
    alignItems: 'center',
    marginTop: 14,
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
    marginTop: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  statBlock: {
    alignItems: 'center',
    paddingHorizontal: 26,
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
    height: 32,
    backgroundColor: '#DDDDDD',
  },
  editBtn: {
    marginTop: 22,
    height: 50,
    paddingHorizontal: 24,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  editBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.primary,
  },
  section: {
    marginTop: 28,
  },
  sectionTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: Colors.title,
    marginBottom: 8,
  },
  aboutText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    lineHeight: 25,
    color: Colors.paragraph,
  },
  readMore: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.primary,
    marginTop: 4,
  },
  interestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  changeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryTintLight,
    paddingHorizontal: 14,
    height: 28,
    borderRadius: 14,
  },
  changeText: {
    fontFamily: FontFamily.medium,
    fontSize: 10,
    color: Colors.primary,
    letterSpacing: 0.4,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tagChip: {
    paddingHorizontal: 16,
    height: 33,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagText: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.white,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 22,
  },
  modalTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 20,
    color: Colors.title,
    marginBottom: 16,
  },
  inputLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.subText,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.title,
    marginBottom: 14,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 6,
  },
  modalCancel: {
    height: 48,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  modalCancelText: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    color: Colors.subText,
  },
});
