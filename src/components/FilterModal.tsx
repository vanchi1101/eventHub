import React, { useRef, useState } from 'react';
import {
  GestureResponderEvent,
  LayoutChangeEvent,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORIES, CategoryId, LOCATIONS } from '@/data/mockData';
import { FilterState, useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';

const HISTOGRAM_HEIGHTS = [19, 51, 38, 29, 25, 29, 38, 29, 25, 29, 38];
const MIN_PRICE = 0;
const MAX_PRICE = 200;

export function FilterModal() {
  const { filterModalOpen, setFilterModalOpen, filter, applyFilter, resetFilter } = useApp();
  const insets = useSafeAreaInsets();

  const [draft, setDraft] = useState<FilterState>(filter);
  const [sliderWidth, setSliderWidth] = useState(300);
  const [showLocations, setShowLocations] = useState(false);

  const sliderWidthRef = useRef(300);
  const startPageXRef = useRef(0);
  const startMinRef = useRef(filter.priceMin);
  const startMaxRef = useRef(filter.priceMax);

  const toggleCategory = (id: CategoryId) => {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.includes(id)
        ? prev.categories.filter((c) => c !== id)
        : [...prev.categories, id],
    }));
  };

  const onMinGrant = (e: GestureResponderEvent) => {
    startPageXRef.current = e.nativeEvent.pageX;
    startMinRef.current = draft.priceMin;
  };

  const onMinMove = (e: GestureResponderEvent) => {
    const dx = e.nativeEvent.pageX - startPageXRef.current;
    const deltaPrice = Math.round(
      (dx / Math.max(sliderWidthRef.current, 1)) * (MAX_PRICE - MIN_PRICE)
    );
    const nextMin = Math.max(
      MIN_PRICE,
      Math.min(startMinRef.current + deltaPrice, draft.priceMax - 10)
    );
    setDraft((prev) => ({ ...prev, priceMin: nextMin }));
  };

  const onMaxGrant = (e: GestureResponderEvent) => {
    startPageXRef.current = e.nativeEvent.pageX;
    startMaxRef.current = draft.priceMax;
  };

  const onMaxMove = (e: GestureResponderEvent) => {
    const dx = e.nativeEvent.pageX - startPageXRef.current;
    const deltaPrice = Math.round(
      (dx / Math.max(sliderWidthRef.current, 1)) * (MAX_PRICE - MIN_PRICE)
    );
    const nextMax = Math.min(
      MAX_PRICE,
      Math.max(startMaxRef.current + deltaPrice, draft.priceMin + 10)
    );
    setDraft((prev) => ({ ...prev, priceMax: nextMax }));
  };

  const onSliderLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width - 35;
    if (w > 0) {
      sliderWidthRef.current = w;
      setSliderWidth(w);
    }
  };

  const leftPos = ((draft.priceMin - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * sliderWidth;
  const rightPos = ((draft.priceMax - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * sliderWidth;

  const handleReset = () => {
    const clean: FilterState = {
      categories: [],
      timeRange: null,
      location: 'New York, USA',
      priceMin: 20,
      priceMax: 120,
    };
    setDraft(clean);
    resetFilter();
  };

  return (
    <Modal
      visible={filterModalOpen}
      transparent
      animationType="slide"
      onShow={() => {
        setDraft(filter);
        setShowLocations(false);
      }}
      onRequestClose={() => setFilterModalOpen(false)}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.backdropTap}
          activeOpacity={1}
          onPress={() => setFilterModalOpen(false)}
        />
        <View style={styles.sheetShadowLayer} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.handle} />

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <Text style={styles.heading}>Filter</Text>

            {/* Category Circles */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryRow}
            >
              {CATEGORIES.map((cat) => {
                const active = draft.categories.includes(cat.id);
                return (
                  <TouchableOpacity
                    key={cat.id}
                    activeOpacity={0.85}
                    onPress={() => toggleCategory(cat.id)}
                    style={styles.categoryItem}
                  >
                    <View
                      style={[
                        styles.categoryCircle,
                        active ? styles.categoryCircleActive : styles.categoryCircleIdle,
                      ]}
                    >
                      <Ionicons
                        name={cat.iconName}
                        size={26}
                        color={active ? Colors.white : '#B6B6BE'}
                      />
                    </View>
                    <Text style={styles.categoryLabel}>{cat.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Time & Date */}
            <Text style={styles.sectionTitle}>Time & Date</Text>
            <View style={styles.timeRow}>
              {(['Today', 'Tomorrow', 'This week'] as const).map((slot) => {
                const active = draft.timeRange === slot;
                return (
                  <TouchableOpacity
                    key={slot}
                    activeOpacity={0.85}
                    onPress={() =>
                      setDraft((prev) => ({
                        ...prev,
                        timeRange: prev.timeRange === slot ? null : slot,
                      }))
                    }
                    style={[styles.timeChip, active && styles.timeChipActive]}
                  >
                    <Text style={[styles.timeChipText, active && styles.timeChipTextActive]}>
                      {slot}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() =>
                setDraft((prev) => ({
                  ...prev,
                  timeRange: prev.timeRange === 'This week' ? 'Tomorrow' : 'This week',
                }))
              }
              style={styles.calendarBtn}
            >
              <Ionicons name="calendar" size={18} color={Colors.primary} />
              <Text style={styles.calendarBtnText}>Choose from calendar</Text>
              <Ionicons name="chevron-forward" size={16} color={Colors.primary} />
            </TouchableOpacity>

            {/* Location */}
            <Text style={styles.sectionTitle}>Location</Text>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setShowLocations((v) => !v)}
              style={styles.locationBox}
            >
              <View style={styles.locationIconWrap}>
                <View style={styles.locationIconInner}>
                  <Ionicons name="location-outline" size={16} color={Colors.primary} />
                </View>
              </View>
              <Text style={styles.locationText}>{draft.location}</Text>
              <Ionicons
                name={showLocations ? 'chevron-down' : 'chevron-forward'}
                size={16}
                color={Colors.primary}
              />
            </TouchableOpacity>

            {showLocations && (
              <View style={styles.locationDropdown}>
                {LOCATIONS.map((loc) => (
                  <TouchableOpacity
                    key={loc}
                    onPress={() => {
                      setDraft((prev) => ({ ...prev, location: loc }));
                      setShowLocations(false);
                    }}
                    style={styles.locationOption}
                  >
                    <Text
                      style={[
                        styles.locationOptionText,
                        draft.location === loc && styles.locationOptionActive,
                      ]}
                    >
                      {loc}
                    </Text>
                    {draft.location === loc && (
                      <Ionicons name="checkmark" size={16} color={Colors.primary} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Price Range */}
            <View style={styles.priceHeader}>
              <Text style={styles.sectionTitle}>Select price range</Text>
              <Text style={styles.priceValue}>
                ${draft.priceMin}-${draft.priceMax}
              </Text>
            </View>

            <View style={styles.histogramRow}>
              {HISTOGRAM_HEIGHTS.map((h, idx) => (
                <View key={idx} style={[styles.histBar, { height: h }]} />
              ))}
            </View>

            <View style={styles.sliderWrap} onLayout={onSliderLayout}>
              <View style={styles.sliderTrack} />
              <View
                style={[
                  styles.sliderActiveTrack,
                  {
                    left: leftPos + 17,
                    width: Math.max(rightPos - leftPos, 0),
                  },
                ]}
              />
              <View
                onStartShouldSetResponder={() => true}
                onResponderGrant={onMinGrant}
                onResponderMove={onMinMove}
                style={[styles.thumb, { left: leftPos }]}
              >
                <Ionicons name="code-outline" size={14} color={Colors.headingDark} />
              </View>
              <View
                onStartShouldSetResponder={() => true}
                onResponderGrant={onMaxGrant}
                onResponderMove={onMaxMove}
                style={[styles.thumb, { left: rightPos }]}
              >
                <Ionicons name="code-outline" size={14} color={Colors.headingDark} />
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity activeOpacity={0.85} onPress={handleReset} style={styles.resetBtn}>
              <Text style={styles.resetText}>RESET</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => applyFilter(draft)}
              style={styles.applyBtn}
            >
              <Text style={styles.applyText}>APPLY</Text>
            </TouchableOpacity>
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
    flex: 1,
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
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.modalTop,
    borderTopRightRadius: Radius.modalTop,
    paddingHorizontal: 20,
    paddingTop: 12,
    maxHeight: '90%',
  },
  handle: {
    alignSelf: 'center',
    width: 26,
    height: 4,
    borderRadius: 2.5,
    backgroundColor: 'rgba(178, 178, 178, 0.5)',
    marginBottom: 14,
  },
  scrollContent: {
    paddingBottom: 18,
  },
  heading: {
    fontFamily: FontFamily.regular,
    fontSize: 25,
    lineHeight: 33,
    color: '#000000',
    marginBottom: 18,
  },
  categoryRow: {
    paddingBottom: 18,
    gap: 16,
  },
  categoryItem: {
    alignItems: 'center',
    width: 68,
  },
  categoryCircle: {
    width: 63,
    height: 63,
    borderRadius: 31.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryCircleActive: {
    backgroundColor: Colors.primary,
    ...Shadows.primaryButton,
  },
  categoryCircleIdle: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  categoryLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.title,
  },
  sectionTitle: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    lineHeight: 28,
    color: Colors.title,
    marginTop: 6,
    marginBottom: 10,
  },
  timeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  timeChip: {
    height: 42,
    paddingHorizontal: 16,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  timeChipText: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.mutedGray,
  },
  timeChipTextActive: {
    color: Colors.white,
  },
  calendarBtn: {
    alignSelf: 'flex-start',
    height: 42,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  calendarBtnText: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.mutedGray,
  },
  locationBox: {
    height: 60,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  locationIconWrap: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: Colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  locationIconInner: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.headingDark,
  },
  locationDropdown: {
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 12,
    backgroundColor: Colors.white,
    marginBottom: 10,
    overflow: 'hidden',
  },
  locationOption: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  locationOptionText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.paragraph,
  },
  locationOptionActive: {
    fontFamily: FontFamily.medium,
    color: Colors.primary,
  },
  priceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  priceValue: {
    fontFamily: FontFamily.regular,
    fontSize: 18,
    color: Colors.primaryDeep,
  },
  histogramRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 2,
    height: 54,
    marginTop: 4,
    marginBottom: -4,
  },
  histBar: {
    width: 14,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    backgroundColor: Colors.histogramBar,
  },
  sliderWrap: {
    height: 44,
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 8,
  },
  sliderTrack: {
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.primaryTint,
    marginHorizontal: 17,
  },
  sliderActiveTrack: {
    position: 'absolute',
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.primary,
  },
  thumb: {
    position: 'absolute',
    width: 35,
    height: 35,
    borderRadius: 9,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    gap: 14,
    paddingTop: 10,
  },
  resetBtn: {
    flex: 0.42,
    height: 58,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    letterSpacing: 1,
    color: Colors.title,
  },
  applyBtn: {
    flex: 0.58,
    height: 58,
    borderRadius: Radius.xl,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.primaryButton,
  },
  applyText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    letterSpacing: 1,
    color: Colors.white,
  },
});
