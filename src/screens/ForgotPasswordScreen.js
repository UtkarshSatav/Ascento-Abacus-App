import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email address or Student ID');
      return;
    }
    setLoading(true);
    // Simulate sending — in a school ERP, password resets are typically handled by admin
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.iconBadge}>
          <Ionicons name={sent ? 'checkmark-circle' : 'lock-open'} size={40} color={COLORS.white} />
        </View>

        {!sent ? (
          <>
            <Text style={styles.title}>Forgot Password?</Text>
            <Text style={styles.subtitle}>
              Enter your registered email or Student ID. Your institution's admin will be notified to reset your password.
            </Text>

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email or Student ID</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="mail-outline" size={20} color={COLORS.textLight} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="you@example.com or STU001"
                    placeholderTextColor={COLORS.textLight}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <TouchableOpacity
                style={[styles.resetBtn, loading && { opacity: 0.7 }]}
                onPress={handleReset}
                activeOpacity={0.8}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <>
                    <Text style={styles.resetBtnText}>Send Reset Request</Text>
                    <Ionicons name="arrow-forward" size={18} color={COLORS.white} />
                  </>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.helpBox}>
              <Ionicons name="information-circle" size={18} color={COLORS.primary} />
              <Text style={styles.helpText}>
                You can also contact your center directly to get your password reset.
              </Text>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.title}>Request Sent!</Text>
            <Text style={styles.subtitle}>
              Your password reset request has been sent to the admin. You'll be contacted within 24 hours with your new credentials.
            </Text>

            <View style={styles.sentCard}>
              <View style={styles.sentRow}>
                <Ionicons name="mail" size={20} color={COLORS.green} />
                <Text style={styles.sentText}>Admin has been notified</Text>
              </View>
              <View style={styles.sentRow}>
                <Ionicons name="time" size={20} color={COLORS.accentOrange} />
                <Text style={styles.sentText}>Expect response within 24 hours</Text>
              </View>
              <View style={styles.sentRow}>
                <Ionicons name="call" size={20} color={COLORS.primary} />
                <Text style={styles.sentText}>Or call your center for instant help</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.backToLoginBtn}
              onPress={() => navigation.navigate('Login')}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={18} color={COLORS.primary} />
              <Text style={styles.backToLoginText}>Back to Login</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  header: { paddingTop: 60, paddingHorizontal: SPACING.lg },
  backBtn: {
    width: 40, height: 40, borderRadius: RADIUS.full,
    backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center',
    ...SHADOWS.card,
  },
  content: { flex: 1, paddingHorizontal: SPACING.xl, paddingTop: SPACING.xl },
  iconBadge: {
    width: 72, height: 72, borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
    marginBottom: SPACING.xl, ...SHADOWS.elevated,
  },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.textDark, marginBottom: SPACING.xs },
  subtitle: { fontSize: 14, color: COLORS.textMid, lineHeight: 22, marginBottom: SPACING.xxxl },
  form: { gap: SPACING.lg },
  inputGroup: { gap: SPACING.xs },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.textDark, marginLeft: 4 },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.borderLight,
    borderRadius: RADIUS.lg, height: 54, ...SHADOWS.card,
  },
  inputIcon: { paddingHorizontal: SPACING.md },
  input: { flex: 1, height: '100%', fontSize: 15, color: COLORS.textDark },
  resetBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, backgroundColor: COLORS.primary, borderRadius: RADIUS.xl,
    height: 56, marginTop: SPACING.md, ...SHADOWS.elevated,
  },
  resetBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  helpBox: {
    flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm,
    backgroundColor: `${COLORS.primary}08`, borderRadius: RADIUS.lg,
    padding: SPACING.lg, marginTop: SPACING.xxl,
  },
  helpText: { flex: 1, fontSize: 13, color: COLORS.textMid, lineHeight: 19 },
  sentCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.xl, gap: SPACING.lg, ...SHADOWS.card,
  },
  sentRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  sentText: { fontSize: 14, color: COLORS.textDark, fontWeight: '500' },
  backToLoginBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, borderWidth: 1.5, borderColor: COLORS.primary,
    borderRadius: RADIUS.xl, height: 52, marginTop: SPACING.xxl,
  },
  backToLoginText: { color: COLORS.primary, fontSize: 15, fontWeight: '700' },
});

export default ForgotPasswordScreen;
