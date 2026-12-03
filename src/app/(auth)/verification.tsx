import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SoftBackgroundBlobs } from '@/components/BrandLogo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Colors, FontFamily, Radius } from '@/theme';

export default function VerificationScreen() {
  const insets = useSafeAreaInsets();
  const [digits, setDigits] = useState(['5', '2', '', '']);
  const [seconds, setSeconds] = useState(20);
  const inputRefs = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setInterval(() => {
      setSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const updateDigit = (index: number, value: string) => {
    const clean = value.replace(/[^0-9]/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    if (clean && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleContinue = () => {
    const code = digits.join('');
    if (code.length < 4) {
      Alert.alert('Enter Code', 'Please enter all 4 verification digits.');
      return;
    }
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}
    >
      <SoftBackgroundBlobs />
      <ScreenHeader />

      <View style={styles.body}>
        <Text style={styles.heading}>Verification</Text>
        <Text style={styles.subtitle}>
          We’ve send you the verification{'\n'}code on +1 2620 0323 7631
        </Text>

        <View style={styles.otpRow}>
          {digits.map((digit, index) => {
            const filled = digit.length > 0;
            return (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                value={digit}
                onChangeText={(val) => updateDigit(index, val)}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === 'Backspace' && !digit && index > 0) {
                    inputRefs.current[index - 1]?.focus();
                  }
                }}
                keyboardType="number-pad"
                maxLength={1}
                placeholder="—"
                placeholderTextColor="#DADADA"
                style={[styles.otpBox, filled && styles.otpBoxActive]}
              />
            );
          })}
        </View>

        <View style={styles.ctaWrap}>
          <PrimaryButton label="CONTINUE" onPress={handleContinue} />
        </View>

        <TouchableOpacity
          activeOpacity={0.75}
          disabled={seconds > 0}
          onPress={() => setSeconds(20)}
          style={styles.resendWrap}
        >
          <Text style={styles.resendText}>
            Re-send code in{' '}
            <Text style={styles.timerText}>
              0:{seconds < 10 ? `0${seconds}` : seconds}
            </Text>
          </Text>
        </TouchableOpacity>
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
    marginBottom: 28,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 38,
  },
  otpBox: {
    width: 56,
    height: 56,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    textAlign: 'center',
    fontFamily: FontFamily.medium,
    fontSize: 24,
    color: Colors.title,
  },
  otpBoxActive: {
    borderColor: Colors.primary,
  },
  ctaWrap: {
    paddingHorizontal: 24,
  },
  resendWrap: {
    marginTop: 24,
    alignItems: 'center',
  },
  resendText: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    color: Colors.title,
  },
  timerText: {
    color: Colors.primary,
  },
});
