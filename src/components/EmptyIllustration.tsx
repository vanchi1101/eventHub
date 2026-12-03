import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { Colors } from '@/theme';

export function EmptyCalendarIllustration() {
  return (
    <View style={styles.center}>
      <Svg width={202} height={202} viewBox="0 0 202 202" fill="none">
        <Circle cx="101" cy="101" r="98" fill="#F4F6FA" />
        {/* Calendar Body */}
        <Rect x="42" y="54" width="112" height="98" rx="14" fill="#FFFFFF" />
        <Path
          d="M42 68C42 60.268 48.268 54 56 54H140C147.732 54 154 60.268 154 68V84H42V68Z"
          fill="#FF3B5C"
        />
        {/* Rings */}
        <Rect x="64" y="42" width="12" height="24" rx="6" fill="#DCE2F5" />
        <Rect x="120" y="42" width="12" height="24" rx="6" fill="#DCE2F5" />
        {/* Grid dots */}
        {[98, 114, 130].map((y) =>
          [56, 75, 94, 113, 132].map((x) => (
            <Rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="10"
              height="9"
              rx="3"
              fill="#2E4583"
            />
          ))
        )}
        {/* Clock Overlay */}
        <Circle cx="136" cy="136" r="30" fill="#4FA3FF" />
        <Circle cx="136" cy="136" r="21" fill="#FFFFFF" />
        <Path
          d="M136 123V136L145 141"
          stroke="#2E4583"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Circle cx="136" cy="136" r="4.5" fill="#FFCF52" />
      </Svg>
    </View>
  );
}

export function EmptyNotificationIllustration() {
  return (
    <View style={styles.center}>
      <Svg width={180} height={180} viewBox="0 0 180 180" fill="none">
        <Circle cx="90" cy="90" r="82" fill="#F4F6FA" />
        <Path
          d="M90 38C70.67 38 55 53.67 55 73V98L44 114H136L125 98V73C125 53.67 109.33 38 90 38Z"
          fill="#DDE3F8"
        />
        <Circle cx="90" cy="126" r="11" fill="#B5C1EE" />
        <Circle cx="122" cy="54" r="18" fill={Colors.primary} />
        <Path
          d="M116 54H128M122 48V60"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          transform="rotate(45 122 54)"
        />
      </Svg>
    </View>
  );
}

export function InviteGiftIllustration() {
  return (
    <Svg width={132} height={116} viewBox="0 0 140 124" fill="none">
      {/* Confetti */}
      <Circle cx="24" cy="24" r="4" fill={Colors.coral} />
      <Circle cx="116" cy="20" r="3.5" fill={Colors.green} />
      <Circle cx="18" cy="76" r="3.5" fill={Colors.primary} />
      <Circle cx="122" cy="78" r="4" fill={Colors.orange} />
      <Path d="M36 14L44 22" stroke={Colors.purple} strokeWidth="3" strokeLinecap="round" />
      <Path d="M104 34L112 28" stroke={Colors.coral} strokeWidth="3" strokeLinecap="round" />
      {/* Gift Box */}
      <Rect
        x="34"
        y="48"
        width="68"
        height="54"
        rx="8"
        fill={Colors.yellow}
        transform="rotate(-8 68 75)"
      />
      <Rect
        x="29"
        y="37"
        width="76"
        height="16"
        rx="5"
        fill="#FFD96B"
        transform="rotate(-8 67 45)"
      />
      <Rect
        x="61"
        y="35"
        width="13"
        height="68"
        rx="3"
        fill={Colors.primary}
        transform="rotate(-8 67 69)"
      />
      <Path
        d="M54 34C48 25 58 20 65 31C71 19 82 22 76 32"
        stroke={Colors.primary}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
