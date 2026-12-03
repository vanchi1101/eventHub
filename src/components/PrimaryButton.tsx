import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  showArrow?: boolean;
  variant?: 'primary' | 'outline' | 'subtle';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function PrimaryButton({
  label,
  onPress,
  showArrow = true,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
}: PrimaryButtonProps) {
  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        isPrimary && styles.primary,
        isOutline && styles.outline,
        variant === 'subtle' && styles.subtle,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? Colors.white : Colors.primary} />
      ) : (
        <>
          <Text
            numberOfLines={1}
            style={[
              styles.label,
              isPrimary && styles.labelPrimary,
              isOutline && styles.labelOutline,
              variant === 'subtle' && styles.labelSubtle,
            ]}
          >
            {label}
          </Text>
          {showArrow && isPrimary && (
            <View style={styles.arrowCircle}>
              <Ionicons name="arrow-forward" size={16} color={Colors.white} />
            </View>
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 58,
    borderRadius: Radius.xl + 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    flexDirection: 'row',
    position: 'relative',
  },
  primary: {
    backgroundColor: Colors.primary,
    ...Shadows.primaryButton,
  },
  outline: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  subtle: {
    backgroundColor: '#EEEEF0',
  },
  disabled: {
    opacity: 0.6,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  labelPrimary: {
    color: Colors.white,
  },
  labelOutline: {
    color: Colors.title,
  },
  labelSubtle: {
    color: Colors.paragraph,
  },
  arrowCircle: {
    position: 'absolute',
    right: 14,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3D56F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
