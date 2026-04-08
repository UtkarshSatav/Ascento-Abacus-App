import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';
import AppHeader from '../components/AppHeader';
import { submitInquiry } from '../services/api';

const PROGRAMS = [
  'Abacus Mental Math',
  'Vedic Mathematics',
  'Calligraphy',
  'Handwriting Improvement',
];

const ContactScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState(PROGRAMS[0]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const handleSubmit = async () => {
    if (!name || !phone) {
      Alert.alert('Error', 'Please enter your name and phone number');
      return;
    }
    setLoading(true);
    try {
      await submitInquiry({
        name,
        email: 'user@example.com',
        phone,
        message: `Age: ${age}, Program: ${program}, Message: ${message}`,
      });
      Alert.alert('Success', 'Your inquiry has been submitted! We will contact you within 24 hours.');
      setName(''); setAge(''); setPhone(''); setMessage('');
    } catch (err) {
      Alert.alert('Error', err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <AppHeader
        title="Contact Us"
        showBack
        onBack={() => navigation.goBack()}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Hero */}
          <View style={styles.hero}>
            <View style={styles.heroBadge}>
              <Text style={styles.heroBadgeText}>Reach Out to Us</Text>
            </View>
            <Text style={styles.heroTitle}>
              Start Your Child's{'\n'}
              <Text style={styles.heroAccent}>Genius Journey</Text> Today
            </Text>
            <Text style={styles.heroSub}>
              Our expert educators are here to help with any questions about our programs.
            </Text>
          </View>

          {/* Contact Info Cards */}
          <View style={styles.infoCards}>
            <TouchableOpacity
              style={styles.infoCard}
              onPress={() => Linking.openURL('tel:+919876543210')}
            >
              <View style={[styles.infoIcon, { backgroundColor: `${COLORS.primary}15` }]}>
                <Ionicons name="call" size={22} color={COLORS.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoTitle}>Call Us</Text>
                <Text style={styles.infoText}>+91 98765 43210</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.infoCard}
              onPress={() => Linking.openURL('mailto:info@ascentoabacus.com')}
            >
              <View style={[styles.infoIcon, { backgroundColor: `${COLORS.accentOrange}15` }]}>
                <Ionicons name="mail" size={22} color={COLORS.accentOrange} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoTitle}>Email Us</Text>
                <Text style={styles.infoText}>info@ascentoabacus.com</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
            </TouchableOpacity>

            <View style={styles.infoCard}>
              <View style={[styles.infoIcon, { backgroundColor: `${COLORS.green}15` }]}>
                <Ionicons name="location" size={22} color={COLORS.green} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoTitle}>Visit Us</Text>
                <Text style={styles.infoText}>D-168 C, Patel Garden, Dwarka, New Delhi</Text>
              </View>
            </View>
          </View>

          {/* Inquiry Form */}
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Admission Inquiry</Text>
            <Text style={styles.formSub}>Fill the form and our counselor will call you within 24 hours.</Text>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Parent Name *</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="Full name"
                    placeholderTextColor={COLORS.textLight}
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>
              <View style={[styles.inputGroup, { width: 90 }]}>
                <Text style={styles.label}>Child's Age</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.input}
                    placeholder="e.g. 7"
                    placeholderTextColor={COLORS.textLight}
                    value={age}
                    onChangeText={setAge}
                    keyboardType="number-pad"
                  />
                </View>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number *</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="call-outline" size={18} color={COLORS.textLight} style={{ paddingLeft: SPACING.md }} />
                <TextInput
                  style={styles.input}
                  placeholder="+91 XXXXX XXXXX"
                  placeholderTextColor={COLORS.textLight}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Program of Interest</Text>
              <TouchableOpacity
                style={styles.inputContainer}
                onPress={() => setShowPicker(!showPicker)}
              >
                <Text style={[styles.input, { paddingVertical: 14, paddingHorizontal: SPACING.md }]}>
                  {program}
                </Text>
                <Ionicons
                  name={showPicker ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={COLORS.textMid}
                  style={{ paddingRight: SPACING.md }}
                />
              </TouchableOpacity>
              {showPicker && (
                <View style={styles.pickerDropdown}>
                  {PROGRAMS.map(p => (
                    <TouchableOpacity
                      key={p}
                      style={[styles.pickerItem, p === program && styles.pickerItemActive]}
                      onPress={() => { setProgram(p); setShowPicker(false); }}
                    >
                      <Text style={[styles.pickerText, p === program && styles.pickerTextActive]}>
                        {p}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Message</Text>
              <View style={[styles.inputContainer, { height: 100, alignItems: 'flex-start' }]}>
                <TextInput
                  style={[styles.input, { paddingTop: 12, textAlignVertical: 'top' }]}
                  placeholder="Tell us about your child's requirements..."
                  placeholderTextColor={COLORS.textLight}
                  value={message}
                  onChangeText={setMessage}
                  multiline
                  numberOfLines={4}
                />
              </View>
            </View>

            <TouchableOpacity
              style={[styles.submitBtn, loading && styles.btnDisabled]}
              onPress={handleSubmit}
              activeOpacity={0.8}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <>
                  <Text style={styles.submitBtnText}>Send Inquiry</Text>
                  <Ionicons name="send" size={18} color={COLORS.white} />
                </>
              )}
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  scroll: { flex: 1 },
  hero: { padding: SPACING.xl, paddingTop: SPACING.xxl },
  heroBadge: {
    alignSelf: 'flex-start', backgroundColor: `${COLORS.primary}12`,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full, marginBottom: SPACING.md,
  },
  heroBadgeText: { color: COLORS.primary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  heroTitle: { fontSize: 26, fontWeight: '800', color: COLORS.textDark, lineHeight: 34, marginBottom: SPACING.sm },
  heroAccent: { color: COLORS.primary },
  heroSub: { fontSize: 14, color: COLORS.textMid, lineHeight: 22 },
  infoCards: { paddingHorizontal: SPACING.xl, gap: SPACING.sm },
  infoCard: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.white, padding: SPACING.lg,
    borderRadius: RADIUS.lg, ...SHADOWS.card,
  },
  infoIcon: { width: 44, height: 44, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  infoTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textDark, marginBottom: 2 },
  infoText: { fontSize: 13, color: COLORS.textMid },
  formCard: {
    margin: SPACING.xl, padding: SPACING.xl,
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    ...SHADOWS.card,
  },
  formTitle: { fontSize: 22, fontWeight: '800', color: COLORS.textDark, marginBottom: SPACING.xs },
  formSub: { fontSize: 13, color: COLORS.textMid, marginBottom: SPACING.xl },
  row: { flexDirection: 'row', gap: SPACING.md },
  inputGroup: { marginBottom: SPACING.lg },
  label: { fontSize: 12, fontWeight: '600', color: COLORS.textDark, marginBottom: SPACING.xs, marginLeft: 2 },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.backgroundLight, borderWidth: 1,
    borderColor: COLORS.borderLight, borderRadius: RADIUS.md, height: 48,
  },
  input: { flex: 1, fontSize: 14, color: COLORS.textDark, paddingHorizontal: SPACING.md },
  pickerDropdown: {
    marginTop: SPACING.xs, backgroundColor: COLORS.white,
    borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.borderLight,
    ...SHADOWS.card,
  },
  pickerItem: { paddingVertical: SPACING.md, paddingHorizontal: SPACING.lg },
  pickerItemActive: { backgroundColor: `${COLORS.primary}10` },
  pickerText: { fontSize: 14, color: COLORS.textMid },
  pickerTextActive: { color: COLORS.primary, fontWeight: '600' },
  submitBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl, height: 52, marginTop: SPACING.sm,
    ...SHADOWS.elevated,
  },
  btnDisabled: { opacity: 0.7 },
  submitBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
});

export default ContactScreen;
