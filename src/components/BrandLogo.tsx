import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors, FontFamily } from '@/theme';

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  wordmarkColor?: string;
  inlineWordmark?: boolean;
}

export function BrandLogo({
  size = 56,
  showWordmark = true,
  wordmarkColor = Colors.brandDark,
  inlineWordmark = false,
}: BrandLogoProps) {
  const icon = (
    <Svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <Path
        d="M46.5 18.8C42.2 12.9 35.2 9.5 27.6 10.1C16.8 10.9 8.5 20.1 8.8 31C9.1 42.1 18.1 51 29.3 51C36.9 51 43.8 46.8 47.3 40.3"
        stroke={Colors.primary}
        strokeWidth={10.5}
        strokeLinecap="round"
      />
      <Path
        d="M27 32L43.5 20.5"
        stroke={Colors.cyan}
        strokeWidth={9.5}
        strokeLinecap="round"
      />
    </Svg>
  );

  if (!showWordmark) {
    return icon;
  }

  if (inlineWordmark) {
    return (
      <View style={styles.inlineRow}>
        {icon}
        <Text style={[styles.inlineText, { color: wordmarkColor }]}>ventHub</Text>
      </View>
    );
  }

  return (
    <View style={styles.column}>
      {icon}
      <Text style={[styles.wordmark, { color: wordmarkColor }]}>EventHub</Text>
    </View>
  );
}

export function SoftBackgroundBlobs() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={styles.blobTopRight} />
      <View style={styles.blobTopLeft} />
      <View style={styles.blobBottomRight} />
      <View style={styles.blobBottomLeft} />
    </View>
  );
}

const styles = StyleSheet.create({
  column: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    fontFamily: FontFamily.medium,
    fontSize: 35,
    lineHeight: 44,
    marginTop: 6,
    letterSpacing: -0.3,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inlineText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 38,
    lineHeight: 46,
    marginLeft: -4,
    letterSpacing: -0.5,
  },
  blobTopRight: {
    position: 'absolute',
    top: -90,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
  },
  blobTopLeft: {
    position: 'absolute',
    top: -30,
    left: -70,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(240, 99, 90, 0.06)',
  },
  blobBottomRight: {
    position: 'absolute',
    bottom: -110,
    right: -90,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(86, 105, 255, 0.09)',
  },
  blobBottomLeft: {
    position: 'absolute',
    bottom: -60,
    left: -100,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: 'rgba(0, 248, 255, 0.09)',
  },
});
