import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';

const STEPS = [
  {
    icon: 'chatbubble-ellipses',
    color: COLORS.primary,
    title: 'Submit an Inquiry',
    desc: 'Fill out the admission inquiry form with your details and program of interest.',
  },
  {
    icon: 'call',
    color: COLORS.green,
    title: 'Get a Callback',
    desc: 'Our counselor will contact you within 24 hours to discuss the right program for your child.',
  },
  {
    icon: 'school',
    color: COLORS.accentOrange,
    title: 'Enroll & Get Credentials',
    desc: 'Once enrolled, you will receive your Student ID and password to access the Student Portal.',
  },
];

const RegisterScreen = ({ navigation }) => (
  <View style={styles.root}>
    <View style={styles.header}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={COLORS.textDark} />
      </TouchableOpacity>
    </View>

    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.logoBadge}>
        <Ionicons name="person-add" size={36} color={COLORS.white} />
      </View>
      <Text style={styles.title}>How to Register</Text>
      <Text style={styles.subtitle}>
        Student accounts are created by the institution after enrollment. Here's how to get started:
      </Text>

      <View style={styles.stepsContainer}>
        {STEPS.map((step, index) => (
          <View key={index} style={styles.stepCard}>
            <View style={styles.stepLeft}>
              <View style={[styles.stepIcon, { backgroundColor: `${step.color}12` }]}>
                <Ionicons name={step.icon} size={22} color={step.color} />
              </View>
              {index < STEPS.length - 1 && <View style={styles.stepLine} />}
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepNum}>Step {index + 1}</Text>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDesc}>{step.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.inquiryBtn}
        onPress={() => navigation.navigate('Contact')}
        activeOpacity={0.8}
      >
        <Text style={styles.inquiryBtnText}>Start Admission Inquiry</Text>
        <Ionicons name="arrow-forward" size={18} color={COLORS.white} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.callBtn}
        onPress={() => Linking.openURL('tel:+919876543210')}
        activeOpacity={0.8}
      >
        <Ionicons name="call" size={18} color={COLORS.primary} />
        <Text style={styles.callBtnText}>Call Us Directly</Text>
      </TouchableOpacity>

      <View style={styles.alreadyRow}>
        <Text style={styles.alreadyText}>Already have credentials?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginLink}>Sign In</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  header: { paddingTop: 60, paddingHorizontal: SPACING.lg },
  backBtn: {
    width: 40, height: 40, borderRadius: RADIUS.full,
    backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center',
    ...SHADOWS.card,
  },
  content: { flex: 1, paddingHorizontal: SPACING.xl, paddingTop: SPACING.xl },
  logoBadge: {
    width: 72, height: 72, borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
    marginBottom: SPACING.xl, ...SHADOWS.elevated,
  },
  title: { fontSize: 28, fontWeight: '800', color: COLORS.textDark, marginBottom: SPACING.xs },
  subtitle: { fontSize: 14, color: COLORS.textMid, lineHeight: 22, marginBottom: SPACING.xxl },
  stepsContainer: { gap: 0 },
  stepCard: { flexDirection: 'row', gap: SPACING.lg },
  stepLeft: { alignItems: 'center', width: 48 },
  stepIcon: {
    width: 48, height: 48, borderRadius: RADIUS.full,
    alignItems: 'center', justifyContent: 'center',
  },
  stepLine: {
    width: 2, flex: 1, backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.xs,
  },
  stepBody: { flex: 1, paddingBottom: SPACING.xxl },
  stepNum: { fontSize: 11, fontWeight: '700', color: COLORS.textLight, letterSpacing: 1, marginBottom: 2 },
  stepTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark, marginBottom: SPACING.xs },
  stepDesc: { fontSize: 13, color: COLORS.textMid, lineHeight: 20 },
  inquiryBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, backgroundColor: COLORS.primary, borderRadius: RADIUS.xl,
    height: 56, marginTop: SPACING.md, ...SHADOWS.elevated,
  },
  inquiryBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  callBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, borderWidth: 1.5, borderColor: COLORS.primary,
    borderRadius: RADIUS.xl, height: 52, marginTop: SPACING.md,
  },
  callBtnText: { color: COLORS.primary, fontSize: 15, fontWeight: '700' },
  alreadyRow: {
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    gap: SPACING.xs, marginTop: SPACING.xxxl,
  },
  alreadyText: { color: COLORS.textMid, fontSize: 14 },
  loginLink: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
});

export default RegisterScreen;
