import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { EVENTS } from '@/data/mockData';
import { Colors, FontFamily } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OnboardingSlide {
  id: string;
  title: string;
  subtitle: string;
  previewType: 'explore' | 'calendar' | 'map';
}

const SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Explore Upcoming and Nearby Events',
    subtitle:
      'Discover live concerts, cultural exhibitions, food markets, and workshops curated around your city.',
    previewType: 'explore',
  },
  {
    id: '2',
    title: 'Web Have Modern Events Calendar Feature',
    subtitle:
      'Save upcoming shows, manage your schedule, and never miss a moment with smart event reminders.',
    previewType: 'calendar',
  },
  {
    id: '3',
    title: 'To Look Up More Events or Activities Nearby By Map',
    subtitle:
      'Switch to interactive map view to browse venues near your location and book tickets in seconds.',
    previewType: 'map',
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useApp();
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const finish = () => {
    completeOnboarding();
    router.replace('/(auth)/sign-in');
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      const next = activeIndex + 1;
      listRef.current?.scrollToIndex({ index: next, animated: true });
      setActiveIndex(next);
    } else {
      finish();
    }
  };

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveIndex(idx);
  };

  const renderMockPhone = (previewType: OnboardingSlide['previewType']) => (
    <View style={styles.phoneOuter}>
      <View style={styles.phoneNotch} />
      <View style={styles.phoneInner}>
        {previewType === 'explore' && (
          <>
            <View style={styles.mockBlueHeader}>
              <Text style={styles.mockHeaderTitle}>New York, USA</Text>
              <View style={styles.mockSearchBar}>
                <Ionicons name="search" size={11} color="rgba(255,255,255,0.75)" />
                <Text style={styles.mockSearchText}>Search...</Text>
              </View>
            </View>
            <View style={styles.mockChipsRow}>
              <View style={[styles.mockChip, { backgroundColor: Colors.coral }]}>
                <Text style={styles.mockChipText}>Sports</Text>
              </View>
              <View style={[styles.mockChip, { backgroundColor: Colors.orange }]}>
                <Text style={styles.mockChipText}>Music</Text>
              </View>
              <View style={[styles.mockChip, { backgroundColor: Colors.green }]}>
                <Text style={styles.mockChipText}>Food</Text>
              </View>
            </View>
            <View style={styles.mockCard}>
              <Image source={{ uri: EVENTS[0].image }} style={styles.mockCardImg} />
              <Text numberOfLines={1} style={styles.mockCardTitle}>
                International Jazz Day
              </Text>
              <Text numberOfLines={1} style={styles.mockCardSub}>
                36 Guild Street London, UK
              </Text>
            </View>
          </>
        )}

        {previewType === 'calendar' && (
          <View style={styles.mockCalendarWrap}>
            <View style={styles.mockTopBar}>
              <Text style={styles.mockDarkTitle}>Events Calendar</Text>
              <View style={styles.mockSeg}>
                <View style={styles.mockSegActive}>
                  <Text style={styles.mockSegActiveText}>UPCOMING</Text>
                </View>
                <Text style={styles.mockSegIdleText}>PAST</Text>
              </View>
            </View>
            {EVENTS.slice(0, 3).map((evt) => (
              <View key={evt.id} style={styles.mockListRow}>
                <Image source={{ uri: evt.image }} style={styles.mockThumb} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.mockDateText}>{evt.dateLabel}</Text>
                  <Text numberOfLines={1} style={styles.mockRowTitle}>
                    {evt.title}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {previewType === 'map' && (
          <View style={styles.mockMapWrap}>
            <View style={styles.mockMapGrid} />
            <View style={[styles.mockPin, { top: 44, left: 42, backgroundColor: Colors.primary }]}>
              <Ionicons name="musical-notes" size={12} color={Colors.white} />
            </View>
            <View style={[styles.mockPin, { top: 76, right: 38, backgroundColor: Colors.green }]}>
              <Ionicons name="restaurant" size={12} color={Colors.white} />
            </View>
            <View style={[styles.mockPin, { top: 120, left: 74, backgroundColor: Colors.coral }]}>
              <Ionicons name="basketball" size={12} color={Colors.white} />
            </View>
            <View style={styles.mockMapBottomCard}>
              <Image source={{ uri: EVENTS[1].image }} style={styles.mockThumb} />
              <View style={{ flex: 1 }}>
                <Text style={styles.mockDateText}>{EVENTS[1].dateLabel}</Text>
                <Text numberOfLines={1} style={styles.mockRowTitle}>
                  {EVENTS[1].title}
                </Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );

  const current = SLIDES[activeIndex];

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, 20) }]}>
      <View style={styles.slidesWrap}>
        <FlatList
          ref={listRef}
          data={SLIDES}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          onMomentumScrollEnd={onMomentumEnd}
          renderItem={({ item }) => (
            <View style={styles.slideItem}>{renderMockPhone(item.previewType)}</View>
          )}
        />
      </View>

      <View style={[styles.bottomSheet, { paddingBottom: Math.max(insets.bottom + 14, 28) }]}>
        <View style={styles.textBlock}>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.subtitle}>{current.subtitle}</Text>
        </View>

        <View style={styles.directionalRow}>
          <TouchableOpacity activeOpacity={0.7} onPress={finish} style={styles.sideBtn}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <View style={styles.dotsRow}>
            {SLIDES.map((s, idx) => (
              <View
                key={s.id}
                style={[
                  styles.dot,
                  idx === activeIndex ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </View>

          <TouchableOpacity activeOpacity={0.7} onPress={handleNext} style={styles.sideBtn}>
            <Text style={styles.nextText}>
              {activeIndex === SLIDES.length - 1 ? 'Start' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  slidesWrap: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  slideItem: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 12,
  },
  phoneOuter: {
    width: 244,
    height: 365,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    backgroundColor: '#EDF1F8',
    paddingHorizontal: 10,
    paddingTop: 10,
    marginBottom: -28,
    borderWidth: 2,
    borderColor: '#E1E7F2',
  },
  phoneNotch: {
    alignSelf: 'center',
    width: 78,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D6DFEE',
    marginBottom: 8,
  },
  phoneInner: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#F8F9FE',
    overflow: 'hidden',
  },
  mockBlueHeader: {
    backgroundColor: Colors.primaryHeader,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 20,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  mockHeaderTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 10,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  mockSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  mockSearchText: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
  },
  mockChipsRow: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    marginTop: -12,
    marginBottom: 12,
  },
  mockChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mockChipText: {
    fontFamily: FontFamily.medium,
    fontSize: 9,
    color: Colors.white,
  },
  mockCard: {
    marginHorizontal: 12,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 8,
  },
  mockCardImg: {
    width: '100%',
    height: 94,
    borderRadius: 8,
    marginBottom: 8,
  },
  mockCardTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 11,
    color: Colors.title,
  },
  mockCardSub: {
    fontFamily: FontFamily.regular,
    fontSize: 9,
    color: Colors.subText,
    marginTop: 2,
  },
  mockCalendarWrap: {
    padding: 12,
    gap: 10,
  },
  mockTopBar: {
    gap: 8,
    marginBottom: 2,
  },
  mockDarkTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Colors.title,
  },
  mockSeg: {
    flexDirection: 'row',
    backgroundColor: '#EFEFF5',
    borderRadius: 14,
    padding: 3,
    alignItems: 'center',
  },
  mockSegActive: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 11,
    paddingVertical: 4,
    alignItems: 'center',
  },
  mockSegActiveText: {
    fontFamily: FontFamily.medium,
    fontSize: 8,
    color: Colors.primary,
  },
  mockSegIdleText: {
    flex: 1,
    textAlign: 'center',
    fontFamily: FontFamily.medium,
    fontSize: 8,
    color: Colors.subText,
  },
  mockListRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    padding: 6,
    borderRadius: 10,
  },
  mockThumb: {
    width: 36,
    height: 40,
    borderRadius: 6,
  },
  mockDateText: {
    fontFamily: FontFamily.medium,
    fontSize: 8,
    color: Colors.primary,
  },
  mockRowTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 10,
    color: Colors.title,
  },
  mockMapWrap: {
    flex: 1,
    backgroundColor: '#EEF2FA',
    position: 'relative',
    justifyContent: 'flex-end',
    padding: 10,
  },
  mockMapGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 1,
    borderColor: '#E0E6F2',
  },
  mockPin: {
    position: 'absolute',
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mockMapBottomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    padding: 8,
    borderRadius: 10,
  },
  bottomSheet: {
    backgroundColor: Colors.primary,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    paddingHorizontal: 36,
    paddingTop: 36,
    minHeight: 295,
    justifyContent: 'space-between',
  },
  textBlock: {
    alignItems: 'center',
  },
  title: {
    fontFamily: FontFamily.medium,
    fontSize: 22,
    lineHeight: 31,
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 14,
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 24,
    color: Colors.white,
    opacity: 0.82,
    textAlign: 'center',
  },
  directionalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  sideBtn: {
    minWidth: 56,
    paddingVertical: 6,
  },
  skipText: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: Colors.white,
    opacity: 0.55,
  },
  nextText: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    color: Colors.white,
    textAlign: 'right',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.white,
  },
  dotActive: {
    opacity: 1,
  },
  dotInactive: {
    opacity: 0.28,
  },
});
