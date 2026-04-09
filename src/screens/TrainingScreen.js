import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Switch,
  ImageBackground,
  Alert,
  Linking,
  ActivityIndicator,
  Share,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import { submitInquiry } from '../services/api';

// ─── Data ─────────────────────────────────────────────────────────────────────
const BENEFITS = [
  {
    id: 'pedagogy',
    icon: 'trophy',
    title: 'Award-winning pedagogy',
    desc: 'Scientifically proven brain development models for children aged 5-15.',
  },
  {
    id: 'global',
    icon: 'globe',
    title: 'International presence',
    desc: 'Global brand recognition across 15+ countries with certified standards.',
  },
  {
    id: 'roi',
    icon: 'wallet',
    title: 'Low investment / High impact',
    desc: 'Optimized business model designed for quick ROI and maximum social value.',
  },
  {
    id: 'training',
    icon: 'school',
    title: 'Full teacher training',
    desc: 'Comprehensive certification and continuous support for your faculty.',
  },
];

const EXPERIENCE_OPTIONS = [
  { label: 'Select your experience level', value: '' },
  { label: 'Fresh Entrepreneur', value: 'none' },
  { label: 'Teaching Background', value: 'teaching' },
  { label: 'Business Management', value: 'business' },
  { label: 'Other Professional', value: 'other' },
];

// ─── Sub-components ────────────────────────────────────────────────────────────
const BenefitCard = ({ item }) => (
  <View style={styles.benefitCard}>
    <View style={styles.benefitIcon}>
      <Ionicons name={item.icon} size={22} color={COLORS.primary} />
    </View>
    <View style={styles.benefitBody}>
      <Text style={styles.benefitTitle}>{item.title}</Text>
      <Text style={styles.benefitDesc}>{item.desc}</Text>
    </View>
  </View>
);

// Simple custom picker workaround for React Native
const ExperiencePicker = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const selected = EXPERIENCE_OPTIONS.find((o) => o.value === value) || EXPERIENCE_OPTIONS[0];

  return (
    <View>
      <TouchableOpacity style={styles.picker} onPress={() => setOpen(!open)} activeOpacity={0.8}>
        <Text style={[styles.pickerText, !value && { color: COLORS.textLight }]}>
          {selected.label}
        </Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={COLORS.textMid} />
      </TouchableOpacity>
      {open && (
        <View style={styles.pickerDropdown}>
          {EXPERIENCE_OPTIONS.slice(1).map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.pickerOption, value === opt.value && styles.pickerOptionActive]}
              onPress={() => { onChange(opt.value); setOpen(false); }}
            >
              <Text style={[styles.pickerOptionText, value === opt.value && { color: COLORS.primary, fontWeight: '700' }]}>
                {opt.label}
              </Text>
              {value === opt.value && <Ionicons name="checkmark" size={16} color={COLORS.primary} />}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────
const TrainingScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [experience, setExperience] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !city.trim() || !experience) {
      Alert.alert('Incomplete', 'Please fill in all fields.');
      return;
    }
    if (!agreed) {
      Alert.alert('Agreement Required', 'Please agree to receive updates.');
      return;
    }
    setSubmitting(true);
    try {
      const expLabel = EXPERIENCE_OPTIONS.find(o => o.value === experience)?.label || experience;
      await submitInquiry({
        name: name.trim(),
        phone: '',
        program: 'Franchise Inquiry',
        message: `City: ${city.trim()}, Experience: ${expLabel}`,
      });
      Alert.alert(
        'Inquiry Sent!',
        `Thank you ${name}! Our team will contact you within 24 hours.`,
        [{ text: 'Great!', onPress: () => { setName(''); setCity(''); setExperience(''); setAgreed(false); } }]
      );
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCall = () => Linking.openURL('tel:+911234567890');
  const handleWhatsApp = () => Linking.openURL('https://wa.me/911234567890');
  const handleShare = () => Share.share({
    message: 'Become an Ascento Abacus franchise partner! Join the educational revolution. Learn more at https://ascentoabacus.com/franchise',
  });

  return (
    <View style={styles.root}>
      <AppHeader
        title="Franchise & Training"
        showBack
        showShare
        onBack={() => navigation.navigate('Home')}
        onShare={handleShare}
      />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Hero ── */}
        <View style={styles.hero}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80' }}
            style={styles.heroBg}
          >
            <LinearGradient
              colors={['transparent', 'rgba(15,25,40,0.75)', 'rgba(15,25,40,0.95)']}
              style={styles.heroGrad}
            >
              <View style={styles.heroBadge}>
                <Text style={styles.heroBadgeText}>PARTNERSHIP OPPORTUNITY</Text>
              </View>
              <Text style={styles.heroTitle}>
                Join the Educational Revolution: Become an Entrepreneur with a Social Cause
              </Text>
            </LinearGradient>
          </ImageBackground>
        </View>

        {/* ── Why Partner ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeadRow}>
            <Ionicons name="shield-checkmark" size={28} color={COLORS.primary} />
            <Text style={styles.sectionTitle}>Why Partner with Ascento?</Text>
          </View>
          <View style={styles.benefitList}>
            {BENEFITS.map((b) => (
              <BenefitCard key={b.id} item={b} />
            ))}
          </View>
        </View>

        {/* ── Franchise Inquiry Form ── */}
        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Franchise Inquiry</Text>
          <Text style={styles.formSub}>
            Share your details and our team will contact you within 24 hours.
          </Text>

          {/* Full Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="John Doe"
              placeholderTextColor={COLORS.textLight}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          {/* City */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>City / Region</Text>
            <View style={styles.inputIcon}>
              <Ionicons name="location-outline" size={18} color={COLORS.textLight} style={styles.inputIconLeft} />
              <TextInput
                style={[styles.input, styles.inputWithIcon]}
                placeholder="Your City"
                placeholderTextColor={COLORS.textLight}
                value={city}
                onChangeText={setCity}
              />
            </View>
          </View>

          {/* Experience */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Professional Experience</Text>
            <ExperiencePicker value={experience} onChange={setExperience} />
          </View>

          {/* Agree checkbox */}
          <TouchableOpacity
            style={styles.checkRow}
            onPress={() => setAgreed(!agreed)}
            activeOpacity={0.8}
          >
            <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
              {agreed && <Ionicons name="checkmark" size={14} color={COLORS.white} />}
            </View>
            <Text style={styles.checkLabel}>
              I agree to receive updates about franchise opportunities via email/SMS.
            </Text>
          </TouchableOpacity>

          {/* Submit */}
          <TouchableOpacity
            style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            activeOpacity={0.85}
            disabled={submitting}
          >
            <Text style={styles.submitBtnText}>{submitting ? 'Sending...' : 'Send Inquiry'}</Text>
            {!submitting && <Ionicons name="send" size={18} color={COLORS.white} />}
          </TouchableOpacity>

          {/* Direct Support */}
          <View style={styles.supportRow}>
            <Text style={styles.supportLabel}>Direct Support</Text>
            <View style={styles.supportBtns}>
              <TouchableOpacity style={styles.callBtn} onPress={handleCall} activeOpacity={0.8}>
                <Ionicons name="call" size={18} color={COLORS.primary} />
                <Text style={styles.callBtnText}>Call Now</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.waBtn} onPress={handleWhatsApp} activeOpacity={0.8}>
                <Ionicons name="logo-whatsapp" size={18} color={COLORS.whatsappText} />
                <Text style={styles.waBtnText}>WhatsApp</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      <BottomNav activeScreen="Training" onNavigate={(s) => navigation.navigate(s)} />
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },

  // Hero
  hero: { height: 320 },
  heroBg: { flex: 1 },
  heroGrad: { flex: 1, justifyContent: 'flex-end', padding: SPACING.xxl, gap: SPACING.md },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  heroBadgeText: { color: COLORS.white, fontSize: 9, fontWeight: '700', letterSpacing: 1.4 },
  heroTitle: { fontSize: 20, fontWeight: '700', color: COLORS.white, lineHeight: 28 },

  // Section
  section: { padding: SPACING.xxl, gap: SPACING.lg },
  sectionHeadRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark },
  benefitList: { gap: SPACING.md },
  benefitCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    padding: SPACING.lg,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.card,
  },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitBody: { flex: 1, gap: 4 },
  benefitTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  benefitDesc: { fontSize: 13, color: COLORS.textMid, lineHeight: 19 },

  // Form section
  formSection: {
    marginTop: SPACING.lg,
    padding: SPACING.xxl,
    backgroundColor: `${COLORS.primary}08`,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    gap: SPACING.lg,
  },
  formTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textDark },
  formSub: { fontSize: 13, color: COLORS.textMid, lineHeight: 20, marginTop: -SPACING.sm },

  // Fields
  fieldGroup: { gap: 6 },
  label: { fontSize: 13, fontWeight: '500', color: COLORS.textDark, marginLeft: 4 },
  input: {
    height: 50,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.borderMid,
    fontSize: 14,
    color: COLORS.textDark,
  },
  inputIcon: { position: 'relative' },
  inputIconLeft: { position: 'absolute', left: 14, top: 16, zIndex: 2 },
  inputWithIcon: { paddingLeft: 44 },

  // Picker
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 50,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.borderMid,
  },
  pickerText: { fontSize: 14, color: COLORS.textDark, flex: 1 },
  pickerDropdown: {
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderMid,
    marginTop: 4,
    ...SHADOWS.card,
    zIndex: 99,
  },
  pickerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  pickerOptionActive: { backgroundColor: COLORS.primaryLight },
  pickerOptionText: { fontSize: 14, color: COLORS.textDark },

  // Checkbox
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.md },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: RADIUS.sm,
    borderWidth: 2,
    borderColor: COLORS.borderMid,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkLabel: { flex: 1, fontSize: 12, color: COLORS.textMid, lineHeight: 18 },

  // Submit button
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: 17,
    ...SHADOWS.elevated,
  },
  submitBtnDisabled: { opacity: 0.7 },
  submitBtnText: { color: COLORS.white, fontWeight: '700', fontSize: 15 },

  // Support
  supportRow: { alignItems: 'center', gap: SPACING.md, paddingTop: SPACING.lg, borderTopWidth: 1, borderTopColor: COLORS.borderLight },
  supportLabel: { fontSize: 13, color: COLORS.textMid, fontWeight: '500' },
  supportBtns: { flexDirection: 'row', gap: SPACING.md },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.borderMid,
  },
  callBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.textDark },
  waBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
    backgroundColor: `${COLORS.whatsapp}15`,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: `${COLORS.whatsapp}30`,
  },
  waBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.whatsappText },
});

export default TrainingScreen;
