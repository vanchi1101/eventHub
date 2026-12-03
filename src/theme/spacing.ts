import { ViewStyle } from 'react-native';
import { Colors } from './colors';

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const Radius = {
  xs: 5,
  sm: 7,
  md: 10,
  lg: 12,
  xl: 14,
  card: 18,
  pill: 21,
  modalTop: 38,
  round: 999,
} as const;

export const Shadows: Record<'card' | 'primaryButton' | 'whiteButton' | 'pill' | 'tabBar', ViewStyle> = {
  card: {
    shadowColor: Colors.shadowCard,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  primaryButton: {
    shadowColor: Colors.shadowPrimaryButton,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  whiteButton: {
    shadowColor: Colors.shadowWhiteButton,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 4,
  },
  pill: {
    shadowColor: '#2E2E4F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 4,
  },
  tabBar: {
    shadowColor: '#9DB2D6',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.14,
    shadowRadius: 16,
    elevation: 12,
  },
};
