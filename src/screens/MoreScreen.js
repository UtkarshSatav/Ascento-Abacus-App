import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';

const FAQS = [
  { q: 'What age group is the Abacus program for?', a: 'Our Abacus Mental Math program is designed for children aged 5-13. We have different levels suitable for beginners to advanced learners.' },
  { q: 'How long is each level?', a: 'Each level typically takes 3-4 months to complete, with weekly classes of 1-2 hours and daily practice of 15-20 minutes.' },
  { q: 'Do you offer a free demo class?', a: 'Yes! We offer a free demo session at all our centers. Visit the Contact section or call us to book your slot.' },
  { q: 'What are the fee structures?', a: 'Fees vary by program and center. Please contact your nearest center or submit an inquiry through the app for detailed pricing.' },
  { q: 'Can my child join mid-session?', a: 'Yes, we have rolling admissions. Your child will be assessed and placed in the appropriate level.' },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', icon: 'logo-instagram', color: '#E4405F', url: 'https://instagram.com/ascentoabacus' },
  { name: 'Facebook', icon: 'logo-facebook', color: '#1877F2', url: 'https://facebook.com/ascentoabacus' },
  { name: 'YouTube', icon: 'logo-youtube', color: '#FF0000', url: 'https://youtube.com/@ascentoabacus' },
  { name: 'WhatsApp', icon: 'logo-whatsapp', color: '#25D366', url: 'https://wa.me/919876543210' },
];

const FAQItem = ({ item }) => {
  const [open, setOpen] = useState(false);
  return (
    <TouchableOpacity style={styles.faqItem} onPress={() => setOpen(!open)} activeOpacity={0.7}>
      <View style={styles.faqHeader}>
        <Text style={styles.faqQ}>{item.q}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={COLORS.textLight} />
      </View>
      {open && <Text style={styles.faqA}>{item.a}</Text>}
    </TouchableOpacity>
  );
};

const MoreScreen = ({ navigation }) => {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <View style={styles.root}>
      <AppHeader title="More" showBack onBack={() => navigation.navigate('Home')} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Quick Links */}
        <Text style={styles.sectionTitle}>Quick Links</Text>
        <View style={styles.linksGrid}>
          <TouchableOpacity style={styles.linkCard} onPress={() => navigation.navigate('Contact')}>
            <View style={[styles.linkIcon, { backgroundColor: `${COLORS.primary}12` }]}>
              <Ionicons name="chatbubble-ellipses" size={22} color={COLORS.primary} />
            </View>
            <Text style={styles.linkLabel}>Admission Inquiry</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkCard} onPress={() => navigation.navigate('Centers')}>
            <View style={[styles.linkIcon, { backgroundColor: `${COLORS.green}12` }]}>
              <Ionicons name="location" size={22} color={COLORS.green} />
            </View>
            <Text style={styles.linkLabel}>Find Centers</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkCard} onPress={() => navigation.navigate('Training')}>
            <View style={[styles.linkIcon, { backgroundColor: `${COLORS.accentOrange}12` }]}>
              <Ionicons name="business" size={22} color={COLORS.accentOrange} />
            </View>
            <Text style={styles.linkLabel}>Franchise</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkCard} onPress={() => navigation.navigate('Login')}>
            <View style={[styles.linkIcon, { backgroundColor: `${COLORS.purple}12` }]}>
              <Ionicons name="school" size={22} color={COLORS.purple} />
            </View>
            <Text style={styles.linkLabel}>Student Portal</Text>
          </TouchableOpacity>
        </View>

        {/* About */}
        <Text style={styles.sectionTitle}>About Ascento Abacus</Text>
        <TouchableOpacity style={styles.aboutCard} onPress={() => setShowAbout(true)} activeOpacity={0.7}>
          <View style={styles.aboutIcon}>
            <Ionicons name="calculator" size={28} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.aboutTitle}>Ascento Abacus</Text>
            <Text style={styles.aboutSub}>
              Empowering young minds through ancient wisdom and modern cognitive techniques since 2015.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
        </TouchableOpacity>

        {/* FAQs */}
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {FAQS.map((faq, i) => (
          <FAQItem key={i} item={faq} />
        ))}

        {/* Contact & Social */}
        <Text style={styles.sectionTitle}>Connect With Us</Text>
        <View style={styles.socialRow}>
          {SOCIAL_LINKS.map((s) => (
            <TouchableOpacity
              key={s.name}
              style={[styles.socialBtn, { backgroundColor: `${s.color}12` }]}
              onPress={() => Linking.openURL(s.url)}
            >
              <Ionicons name={s.icon} size={24} color={s.color} />
              <Text style={[styles.socialLabel, { color: s.color }]}>{s.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Ascento Abacus v1.0.0</Text>
          <Text style={styles.footerText}>D-168 C, Patel Garden, Dwarka, New Delhi</Text>
          <TouchableOpacity onPress={() => Linking.openURL('mailto:info@ascentoabacus.com')}>
            <Text style={[styles.footerText, { color: COLORS.primary }]}>info@ascentoabacus.com</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* About Modal */}
      <Modal visible={showAbout} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>About Ascento Abacus</Text>
              <TouchableOpacity onPress={() => setShowAbout(false)}>
                <Ionicons name="close-circle" size={28} color={COLORS.textLight} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalLogoWrap}>
                <View style={styles.modalLogo}>
                  <Ionicons name="calculator" size={40} color={COLORS.white} />
                </View>
              </View>
              <Text style={styles.modalBody}>
                Ascento Abacus is a leading education platform dedicated to developing mental math skills
                in children through the ancient art of Abacus and modern cognitive science.
              </Text>
              <Text style={styles.modalBody}>
                Founded with the vision of making every child a mental math champion, we have impacted
                over 145,000+ lives across 50+ centers with our scientifically proven 2-hand methodology.
              </Text>
              <Text style={styles.modalSubhead}>Our Programs</Text>
              <Text style={styles.modalBody}>
                {'\u2022'} Abacus Mental Math (Ages 5-13){'\n'}
                {'\u2022'} Vedic Mathematics (Ages 12+){'\n'}
                {'\u2022'} Calligraphy & Handwriting{'\n'}
                {'\u2022'} Brain Gym Activities
              </Text>
              <Text style={styles.modalSubhead}>Our Mission</Text>
              <Text style={styles.modalBody}>
                To unlock the hidden potential of every child by providing world-class brain development
                programs that build confidence, concentration, and cognitive skills for lifelong success.
              </Text>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <BottomNav activeScreen="More" onNavigate={(s) => navigation.navigate(s)} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  scroll: { flex: 1, padding: SPACING.lg },
  sectionTitle: {
    fontSize: 17, fontWeight: '700', color: COLORS.textDark,
    marginTop: SPACING.xl, marginBottom: SPACING.md,
  },
  linksGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  linkCard: {
    width: '48%', alignItems: 'center', gap: SPACING.sm,
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.xl, ...SHADOWS.card,
  },
  linkIcon: {
    width: 48, height: 48, borderRadius: RADIUS.full,
    alignItems: 'center', justifyContent: 'center',
  },
  linkLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textDark, textAlign: 'center' },
  aboutCard: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.lg, ...SHADOWS.card,
  },
  aboutIcon: {
    width: 52, height: 52, borderRadius: RADIUS.lg,
    backgroundColor: `${COLORS.primary}10`, alignItems: 'center', justifyContent: 'center',
  },
  aboutTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  aboutSub: { fontSize: 12, color: COLORS.textMid, lineHeight: 18, marginTop: 2 },
  faqItem: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: SPACING.lg, marginBottom: SPACING.sm, ...SHADOWS.card,
  },
  faqHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  faqQ: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.textDark, marginRight: SPACING.sm },
  faqA: { fontSize: 13, color: COLORS.textMid, lineHeight: 20, marginTop: SPACING.md },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  socialBtn: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm,
    paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md,
    borderRadius: RADIUS.full,
  },
  socialLabel: { fontSize: 13, fontWeight: '600' },
  footerInfo: {
    alignItems: 'center', gap: SPACING.xs,
    marginTop: SPACING.xxxl, paddingTop: SPACING.xl,
    borderTopWidth: 1, borderTopColor: COLORS.borderLight,
  },
  footerText: { fontSize: 12, color: COLORS.textLight },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white, borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl, padding: SPACING.xxl,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textDark },
  modalLogoWrap: { alignItems: 'center', marginBottom: SPACING.xl },
  modalLogo: {
    width: 72, height: 72, borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
  },
  modalBody: { fontSize: 14, color: COLORS.textMid, lineHeight: 22, marginBottom: SPACING.lg },
  modalSubhead: { fontSize: 15, fontWeight: '700', color: COLORS.textDark, marginBottom: SPACING.sm },
});

export default MoreScreen;
