import React, { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { BrandLogo, SoftBackgroundBlobs } from '@/components/BrandLogo';
import { useApp } from '@/context/AppContext';
import { Colors } from '@/theme';

export default function SplashRoute() {
  const { isAuthenticated, hasSeenOnboarding } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else if (hasSeenOnboarding) {
        router.replace('/(auth)/sign-in');
      } else {
        router.replace('/(auth)/onboarding');
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [isAuthenticated, hasSeenOnboarding]);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => router.replace('/(auth)/onboarding')}
      style={styles.container}
    >
      <SoftBackgroundBlobs />
      <View style={styles.logoWrap}>
        <BrandLogo size={54} inlineWordmark wordmarkColor={Colors.primary} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
