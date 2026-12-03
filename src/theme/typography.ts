import { TextStyle } from 'react-native';

export const FontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

export const Typography: Record<string, TextStyle> = {
  h2: {
    fontFamily: FontFamily.regular,
    fontSize: 35,
    lineHeight: 44,
    letterSpacing: 0,
  },
  h4: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
  },
  h5: {
    fontFamily: FontFamily.medium,
    fontSize: 22,
    lineHeight: 34,
    letterSpacing: 0,
  },
  title1: {
    fontFamily: FontFamily.medium,
    fontSize: 18,
    lineHeight: 34,
    letterSpacing: 0,
  },
  title2: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  title3: {
    fontFamily: FontFamily.medium,
    fontSize: 15,
    lineHeight: 21,
    letterSpacing: 0,
  },
  title4: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  button: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  mainBody: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    lineHeight: 25,
    letterSpacing: 0,
  },
  body2: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 25,
    letterSpacing: 0,
  },
  body3: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    lineHeight: 23,
    letterSpacing: 0,
  },
  subTitle1: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
  },
  subTitle1Cap: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  subTitle2: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
};
