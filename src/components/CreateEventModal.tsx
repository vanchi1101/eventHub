import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORIES, CategoryId } from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius } from '@/theme';
import { PrimaryButton } from './PrimaryButton';

interface CreateEventModalProps {
  visible: boolean;
  onClose: () => void;
}

export function CreateEventModal({ visible, onClose }: CreateEventModalProps) {
  const { addQuickEvent } = useApp();
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('New York, USA');
  const [price, setPrice] = useState('45');
  const [category, setCategory] = useState<CategoryId>('music');

  const handlePublish = () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter an event title.');
      return;
    }
    addQuickEvent(title, category, location, Number(price) || 45);
    setTitle('');
    onClose();
    Alert.alert('Event Published', 'Your event has been added to Upcoming Events!');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <TouchableOpacity style={styles.backdropTap} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 22) }]}>
          <View style={styles.handle} />
          <View style={styles.headerRow}>
            <Text style={styles.title}>Create Event</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={Colors.title} />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Event Title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Rooftop Acoustic Session"
            placeholderTextColor="#9A9EAD"
            style={styles.input}
          />

          <Text style={styles.label}>Category</Text>
          <View style={styles.catRow}>
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setCategory(cat.id)}
                  style={[
                    styles.catChip,
                    active && { backgroundColor: cat.color, borderColor: cat.color },
                  ]}
                >
                  <Ionicons
                    name={cat.iconName}
                    size={15}
                    color={active ? Colors.white : cat.color}
                  />
                  <Text style={[styles.catText, active && { color: Colors.white }]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.twoCol}>
            <View style={{ flex: 1.5 }}>
              <Text style={styles.label}>Location</Text>
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="Venue & City"
                placeholderTextColor="#9A9EAD"
                style={styles.input}
              />
            </View>
            <View style={{ flex: 0.7 }}>
              <Text style={styles.label}>Price ($)</Text>
              <TextInput
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                placeholder="45"
                placeholderTextColor="#9A9EAD"
                style={styles.input}
              />
            </View>
          </View>

          <PrimaryButton
            label="PUBLISH EVENT"
            onPress={handlePublish}
            style={{ marginTop: 12 }}
          />
        </View>
      </KeyboardAvoidingView>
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
    paddingTop: 12,
  },
  handle: {
    alignSelf: 'center',
    width: 26,
    height: 4,
    borderRadius: 2.5,
    backgroundColor: '#D6D6DC',
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: 22,
    color: Colors.title,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.subText,
    marginBottom: 6,
  },
  input: {
    height: 50,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.title,
    marginBottom: 14,
  },
  catRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  catChip: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  catText: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.title,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 12,
  },
});
