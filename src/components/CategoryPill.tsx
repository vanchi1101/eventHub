import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryItem } from '@/data/mockData';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';

interface CategoryPillProps {
  item: CategoryItem;
  selected?: boolean;
  variant?: 'solid' | 'white';
  onPress: () => void;
}

export function CategoryPill({
  item,
  selected = false,
  variant = 'solid',
  onPress,
}: CategoryPillProps) {
  const isWhite = variant === 'white';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.pill,
        isWhite
          ? {
              backgroundColor: selected ? item.color : Colors.white,
            }
          : {
              backgroundColor: item.color,
              borderWidth: selected ? 2 : 0,
              borderColor: Colors.white,
            },
      ]}
    >
      <Ionicons
        name={item.iconName}
        size={16}
        color={isWhite && !selected ? item.color : Colors.white}
      />
      <Text
        style={[
          styles.label,
          {
            color: isWhite && !selected ? Colors.subText : Colors.white,
          },
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    height: 39,
    borderRadius: Radius.pill,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
    gap: 8,
    ...Shadows.pill,
  },
  label: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 20,
  },
});
