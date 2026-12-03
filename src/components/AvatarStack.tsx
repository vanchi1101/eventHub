import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Colors, FontFamily } from '@/theme';

interface AvatarStackProps {
  avatars: string[];
  goingCount: number;
  size?: number;
  labelSize?: number;
}

export function AvatarStack({
  avatars,
  goingCount,
  size = 24,
  labelSize = 12,
}: AvatarStackProps) {
  const overlap = Math.round(size * 0.34);

  return (
    <View style={styles.row}>
      <View style={styles.stack}>
        {avatars.slice(0, 3).map((uri, index) => (
          <Image
            key={`${uri}-${index}`}
            source={{ uri }}
            style={[
              styles.avatar,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
                marginLeft: index === 0 ? 0 : -overlap,
                zIndex: 3 - index,
              },
            ]}
          />
        ))}
      </View>
      <Text style={[styles.countText, { fontSize: labelSize }]}>
        +{goingCount} Going
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    borderWidth: 1.5,
    borderColor: Colors.white,
    backgroundColor: Colors.surfaceAlt,
  },
  countText: {
    fontFamily: FontFamily.medium,
    color: Colors.primaryDeep,
    marginLeft: 10,
  },
});
