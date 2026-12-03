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
import { BrandLogo, SoftBackgroundBlobs } from '@/components/BrandLogo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useApp } from '@/context/AppContext';
import { Colors, FontFamily, Radius, Shadows } from '@/theme';

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const { signIn } = useApp();
  const [email, setEmail] = useState('abc@email.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSignIn = () => {
    if (!email.trim()) {
      Alert.alert('Invalid Email', 'Please enter your email address.');
      return;
    }
    signIn(email);
    router.replace('/(tabs)');
  };

  const handleSocial = (provider: string) => {
    signIn('ashfak@eventhub.com');
    Alert.alert(`Signed in with ${provider}`, 'Welcome back to EventHub!', [
      { text: 'Continue', onPress: () => router.replace('/(tabs)') },
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.root}
    >
      <SoftBackgroundBlobs />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: Math.max(insets.top + 28, 56),
            paddingBottom: Math.max(insets.bottom + 20, 32),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoWrap}>
          <BrandLogo size={58} wordmarkColor={Colors.brandDark} />
        </View>

        <Text style={styles.heading}>Sign in</Text>

        {/* Email */}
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

        {/* Password */}
        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color="#807A7A" />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Your password"
            placeholderTextColor={Colors.subText}
            secureTextEntry={!showPassword}
            style={styles.input}
          />
          <TouchableOpacity onPress={() => setShowPassword((v) => !v)}>
            <Ionicons
              name={showPassword ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color="#9D9898"
            />
          </TouchableOpacity>
        </View>

        {/* Remember & Forgot */}
        <View style={styles.optionsRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setRememberMe((v) => !v)}
            style={styles.rememberRow}
          >
            <View
              style={[
                styles.switchTrack,
                { backgroundColor: rememberMe ? Colors.primary : '#D7D8E2' },
              ]}
            >
              <View
                style={[
                  styles.switchThumb,
                  { alignSelf: rememberMe ? 'flex-end' : 'flex-start' },
                ]}
              />
            </View>
            <Text style={styles.optionText}>Remember Me</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/(auth)/reset-password')}>
            <Text style={styles.optionText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.ctaWrap}>
          <PrimaryButton label="SIGN IN" onPress={handleSignIn} />
        </View>

        <Text style={styles.orText}>OR</Text>

        <View style={styles.socialGroup}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => handleSocial('Google')}
            style={styles.socialBtn}
          >
            <Ionicons name="logo-google" size={22} color="#EA4335" />
            <Text style={styles.socialText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => handleSocial('Facebook')}
            style={styles.socialBtn}
          >
            <Ionicons name="logo-facebook" size={24} color="#1877F2" />
            <Text style={styles.socialText}>Login with Facebook</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Don’t have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
            <Text style={styles.footerLink}>Sign up</Text>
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
    flexGrow: 1,
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 28,
  },
  heading: {
    fontFamily: FontFamily.medium,
    fontSize: 24,
    lineHeight: 32,
    color: Colors.title,
    marginBottom: 20,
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
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
    marginBottom: 32,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  switchTrack: {
    width: 34,
    height: 20,
    borderRadius: 10,
    padding: 2,
    justifyContent: 'center',
  },
  switchThumb: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.white,
  },
  optionText: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    color: Colors.title,
  },
  ctaWrap: {
    paddingHorizontal: 24,
  },
  orText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.muted,
    textAlign: 'center',
    marginVertical: 22,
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
    marginTop: 28,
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
