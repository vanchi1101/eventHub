import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SoftBackgroundBlobs } from '@/components/BrandLogo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const { signUp } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleContinue = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert('Incomplete Details', 'Please enter your full name and email.');
      return;
    }
    if (password && confirmPassword && password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Your passwords do not match.');
      return;
    }
    signUp(fullName, email);
    router.push('/(auth)/verification');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}
    >
      <SoftBackgroundBlobs />
      <ScreenHeader />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Math.max(insets.bottom + 20, 32) },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Sign up</Text>

        <View style={styles.inputBox}>
          <Ionicons name="person-outline" size={20} color="#807A7A" />
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Full name"
            placeholderTextColor={Colors.subText}
            style={styles.input}
          />
        </View>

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

        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color="#807A7A" />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Your password"
            placeholderTextColor={Colors.subText}
            secureTextEntry={!showPass}
            style={styles.input}
          />
          <TouchableOpacity onPress={() => setShowPass((v) => !v)}>
            <Ionicons
              name={showPass ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color="#9D9898"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color="#807A7A" />
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm password"
            placeholderTextColor={Colors.subText}
            secureTextEntry={!showConfirm}
            style={styles.input}
          />
          <TouchableOpacity onPress={() => setShowConfirm((v) => !v)}>
            <Ionicons
              name={showConfirm ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color="#9D9898"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.ctaWrap}>
          <PrimaryButton label="SIGN UP" onPress={handleContinue} />
        </View>

        <Text style={styles.orText}>OR</Text>

        <View style={styles.socialGroup}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => {
              signUp(fullName || 'Ashfak Sayem', email || 'ashfak@eventhub.com');
              router.replace('/(tabs)');
            }}
            style={styles.socialBtn}
          >
            <Ionicons name="logo-google" size={22} color="#EA4335" />
            <Text style={styles.socialText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => {
              signUp(fullName || 'Ashfak Sayem', email || 'ashfak@eventhub.com');
              router.replace('/(tabs)');
            }}
            style={styles.socialBtn}
          >
            <Ionicons name="logo-facebook" size={24} color="#1877F2" />
            <Text style={styles.socialText}>Login with Facebook</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.footerLink}>Signin</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scroll: {
    paddingHorizontal: 28,
    paddingTop: 10,
    flexGrow: 1,
  },
  heading: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    lineHeight: 32,
    color: Colors.title,
    marginBottom: 22,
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
    marginBottom: 18,
  },
  input: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.title,
  },
  ctaWrap: {
    paddingHorizontal: 24,
    marginTop: 14,
  },
  orText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.muted,
    textAlign: 'center',
    marginVertical: 20,
  },
  socialGroup: {
    paddingHorizontal: 22,
    gap: 16,
  },
  socialBtn: {
    height: 56,
    borderRadius: Radius.lg,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    ...Shadows.whiteButton,
  },
  socialText: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    color: Colors.title,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 26,
  },
  footerText: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.title,
  },
  footerLink: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.primary,
  },
});
