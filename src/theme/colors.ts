export const Colors = {
  // Brand & Primary
  primary: '#5669FF',
  primaryHeader: '#4A43EC',
  primaryDeep: '#3F38DD',
  primaryTint: 'rgba(86, 105, 255, 0.12)',
  primaryTintLight: 'rgba(86, 105, 255, 0.1)',
  cyan: '#00F8FF',
  cyanBannerBg: 'rgba(0, 248, 255, 0.16)',

  // Category & Tag Accents (from Figma)
  coral: '#F0635A',
  badgeRed: '#EE544A',
  orange: '#F59762',
  green: '#29D697',
  skyBlue: '#46CDFB',
  purple: '#7D67EE',
  peach: '#FFCD6C',
  yellow: '#FFCF52',

  // Typography
  title: '#120D26',
  textDark: '#0D0C26',
  headingDark: '#141736',
  brandDark: '#37364A',
  paragraph: '#3C3E56',
  subText: '#747688',
  subTextAlt: '#706E8F',
  slate: '#484D70',
  muted: '#9D9898',
  mutedGray: '#807A7A',
  lightGrayText: '#989AA6',
  inactiveIcon: '#8A8D9F',

  // Surfaces & Borders
  white: '#FFFFFF',
  surfaceLight: '#F6F7FB',
  surfaceSubtle: '#F9F9F9',
  surfaceAlt: '#F4F4FE',
  border: '#E4DFDF',
  borderLight: '#E5E5E5',
  histogramBar: '#E7E7E7',
  divider: '#F0F0F0',
  overlay: 'rgba(6, 5, 24, 0.55)',
  glassWhite: 'rgba(255, 255, 255, 0.3)',
  glassBadge: 'rgba(255, 255, 255, 0.78)',

  // Shadow Colors
  shadowCard: '#505588',
  shadowPrimaryButton: '#6F7EC9',
  shadowWhiteButton: '#D3D4E2',
} as const;

export type ColorName = keyof typeof Colors;
