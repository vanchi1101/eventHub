import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SoftBackgroundBlobs } from '@/components/BrandLogo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Colors, FontFamily, Radius } from '@/theme';

export default function ResetPasswordScreen() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');

  const handleSend = () => {
    if (!email.trim()) {
      Alert.alert('Email Required', 'Please enter your email address.');
      return;
    }
    Alert.alert(
      'Reset Link Sent',
      `We sent password reset instructions to ${email.trim()}.`,
      [{ text: 'Back to Sign in', onPress: () => router.back() }]
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}
    >
      <SoftBackgroundBlobs />
      <ScreenHeader />

      <View style={styles.body}>
        <Text style={styles.heading}>Reset Password</Text>
        <Text style={styles.subtitle}>
          Please enter your email address to{'\n'}request a password reset
        </Text>

        <View style={styles.inputBox}>
          <Ionicons name="mail-outline" size={20} color="#807A7A" />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="abc@email.com"
            placeholderTextColor={Colors.subText}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <View style={styles.ctaWrap}>
          <PrimaryButton label="SEND" onPress={handleSend} />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  body: {
    paddingHorizontal: 28,
    paddingTop: 14,
  },
  heading: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    lineHeight: 32,
    color: Colors.title,
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 25,
    color: Colors.title,
    marginBottom: 26,
  },
  inputBox: {
    height: 56,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 38,
  },
  input: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.title,
  },
  ctaWrap: {
    paddingHorizontal: 24,
  },
});
