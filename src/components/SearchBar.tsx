import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontFamily, Radius } from '@/theme';

interface SearchBarProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  variant?: 'header' | 'light';
  editable?: boolean;
  autoFocus?: boolean;
  onPressInput?: () => void;
  onPressFilter?: () => void;
  showFilter?: boolean;
}

export function SearchBar({
  value = '',
  onChangeText,
  placeholder = 'Search...',
  variant = 'header',
  editable = true,
  autoFocus = false,
  onPressInput,
  onPressFilter,
  showFilter = true,
}: SearchBarProps) {
  const isHeader = variant === 'header';

  return (
    <View style={[styles.container, !isHeader && styles.lightContainer]}>
      <TouchableOpacity
        activeOpacity={onPressInput ? 0.8 : 1}
        onPress={onPressInput}
        disabled={!onPressInput && editable}
        style={styles.inputRow}
      >
        <Ionicons
          name="search"
          size={21}
          color={isHeader ? Colors.white : Colors.primary}
        />
        <View
          style={[
            styles.divider,
            { backgroundColor: isHeader ? 'rgba(255,255,255,0.35)' : '#7974E7' },
          ]}
        />
        {editable && !onPressInput ? (
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={isHeader ? 'rgba(255,255,255,0.45)' : '#9E9EB8'}
            autoFocus={autoFocus}
            returnKeyType="search"
            style={[
              styles.input,
              { color: isHeader ? Colors.white : Colors.title },
            ]}
          />
        ) : (
          <Text
            numberOfLines={1}
            style={[
              styles.placeholderText,
              {
                color: value
                  ? isHeader
                    ? Colors.white
                    : Colors.title
                  : isHeader
                  ? 'rgba(255,255,255,0.45)'
                  : '#9E9EB8',
              },
            ]}
          >
            {value || placeholder}
          </Text>
        )}
      </TouchableOpacity>

      {showFilter && (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onPressFilter}
          style={[
            styles.filterPill,
            { backgroundColor: isHeader ? '#5D56F3' : Colors.primary },
          ]}
        >
          <View
            style={[
              styles.filterIconCircle,
              {
                backgroundColor: isHeader ? '#A29EF9' : Colors.white,
              },
            ]}
          >
            <Ionicons
              name="filter"
              size={12}
              color={isHeader ? '#4A43EC' : Colors.primary}
            />
          </View>
          <Text style={styles.filterText}>Filters</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
  },
  lightContainer: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    paddingHorizontal: 14,
    height: 50,
  },
  inputRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    width: 1.5,
    height: 20,
    marginHorizontal: 10,
  },
  input: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 19,
    paddingVertical: 0,
  },
  placeholderText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 19,
  },
  filterPill: {
    height: 32,
    borderRadius: 16,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginLeft: 8,
  },
  filterIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Colors.white,
  },
});
