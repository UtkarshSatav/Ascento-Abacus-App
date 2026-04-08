import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Dimensions,
  ImageBackground,
  Animated,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

const { width: SCREEN_W } = Dimensions.get('window');

// ─── Data ─────────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    id: 'brain',
    icon: 'psychology',
    label: 'Right-Brain Activation',
    desc: 'Stimulating creativity and visualization skills.',
    bg: `${COLORS.primary}0D`,
    border: `${COLORS.primary}1A`,
    color: COLORS.primary,
  },
  {
    id: 'hand',
    icon: 'pan_tool',
    label: '2-Hand Methodology',
    desc: 'Coordinated finger movement for total brain dev.',
    bg: `${COLORS.accentOrange}0D`,
    border: `${COLORS.accentOrange}1A`,
    color: COLORS.accentOrange,
  },
  {
    id: 'bolt',
    icon: 'bolt',
    label: 'Concentration',
    desc: 'Developing lasersharp focus and memory power.',
    bg: `${COLORS.green}0D`,
    border: `${COLORS.green}1A`,
    color: COLORS.green,
  },
  {
    id: 'verified',
    icon: 'verified',
    label: 'Proven Results',
    desc: 'Track record of thousands of successful kids.',
    bg: `${COLORS.purple}0D`,
    border: `${COLORS.purple}1A`,
    color: COLORS.purple,
  },
];

const PROGRAMS = [
  {
    id: 'abacus',
    title: 'Abacus Mastery',
    desc: 'Master the art of mental arithmetic using the traditional Japanese Soroban tool.',
    badge: 'Ages 5-13',
    badgeColor: COLORS.primary,
    level: 'Level 1-8',
    bg: COLORS.primaryLight,
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80',
  },
  {
    id: 'brain',
    title: 'Brain Gym',
    desc: 'Fun, movement-based exercises to improve cognitive function and mental agility.',
    badge: 'Ages 4+',
    badgeColor: COLORS.accentOrange,
    level: 'Foundation',
    bg: COLORS.accentOrangeLight,
    image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&q=80',
  },
  {
    id: 'vedic',
    title: 'Vedic Maths',
    desc: 'Advanced calculation techniques from ancient Indian scriptures for ultra-fast math.',
    badge: 'Ages 12+',
    badgeColor: COLORS.green,
    level: 'Intermediate',
    bg: COLORS.greenLight,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80',
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────────
const StatPill = ({ value, label }) => (
  <View style={styles.statPill}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const FeatureCard = ({ item }) => (
  <View style={[styles.featureCard, { backgroundColor: item.bg, borderColor: item.border }]}>
    <View style={[styles.featureIcon, { backgroundColor: item.bg }]}>
      <MaterialIcons name={item.icon} size={22} color={item.color} />
    </View>
    <Text style={styles.featureTitle}>{item.label}</Text>
    <Text style={styles.featureDesc}>{item.desc}</Text>
  </View>
);

const ProgramCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.programCard} onPress={onPress} activeOpacity={0.85}>
    <View style={[styles.programImageWrap, { backgroundColor: item.bg }]}>
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.programImage}
        imageStyle={{ borderRadius: RADIUS.xl, opacity: 0.75 }}
      >
        <View style={[styles.programBadge, { borderColor: item.badgeColor }]}>
          <Text style={[styles.programBadgeText, { color: item.badgeColor }]}>{item.badge}</Text>
        </View>
      </ImageBackground>
    </View>
    <View style={styles.programBody}>
      <Text style={styles.programTitle}>{item.title}</Text>
      <Text style={styles.programDesc} numberOfLines={2}>{item.desc}</Text>
      <View style={styles.programFooter}>
        <Text style={[styles.programLevel, { color: item.badgeColor }]}>{item.level}</Text>
        <View style={[styles.programArrow, { backgroundColor: `${item.badgeColor}18` }]}>
          <Ionicons name="chevron-forward" size={16} color={item.badgeColor} />
        </View>
      </View>
    </View>
  </TouchableOpacity>
);

// ─── Screen ───────────────────────────────────────────────────────────────────
const HomeScreen = ({ navigation }) => {
  const [city, setCity] = useState('');

  const handleEnroll = () => navigation.navigate('Contact');
  const handleExplore = () => navigation.navigate('Training');
  const handleViewAll = () => navigation.navigate('Programs');

  return (
    <View style={styles.root}>
      <AppHeader showLogo showProfile onProfile={() => navigation.navigate('Login')} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Hero ── */}
        <View style={styles.hero}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80' }}
            style={styles.heroBg}
          >
            <LinearGradient
              colors={['transparent', 'rgba(15,25,40,0.55)', 'rgba(15,25,40,0.95)']}
              style={styles.heroGrad}
            >
              <View style={styles.heroContent}>
                <View style={styles.heroTag}>
                  <Text style={styles.heroTagText}>WORLD-CLASS EDUCATION</Text>
                </View>
                <Text style={styles.heroHeading}>
                  Unlock Your Child's{' '}
                  <Text style={{ color: COLORS.primary }}>Brain Power</Text>
                </Text>
                <Text style={styles.heroSub}>
                  Empowering young minds through ancient wisdom and modern cognitive techniques.
                </Text>
                <TouchableOpacity style={styles.heroCta} onPress={handleEnroll} activeOpacity={0.85}>
                  <Text style={styles.heroCtaText}>Enroll Your Child</Text>
                  <Ionicons name="arrow-forward" size={16} color={COLORS.white} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.heroCtaGhost} onPress={handleExplore} activeOpacity={0.8}>
                  <Text style={styles.heroCtaGhostText}>Explore Franchise</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </ImageBackground>
        </View>

        {/* ── Impact Metrics ── */}
        <View style={styles.metricsWrap}>
          <View style={styles.metricsCard}>
            <StatPill value="10K+" label="STUDENTS" />
            <View style={styles.divider} />
            <StatPill value="145K+" label="LIVES IMPACTED" />
            <View style={styles.divider} />
            <StatPill value="50+" label="CENTERS" />
          </View>
        </View>

        {/* ── Why Choose Us ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose Us</Text>
          <Text style={styles.sectionSub}>Science-backed learning methodology</Text>
          <View style={styles.featuresGrid}>
            {FEATURES.map((f) => (
              <FeatureCard key={f.id} item={f} />
            ))}
          </View>
        </View>

        {/* ── Our Programs ── */}
        <View style={styles.programsSection}>
          <View style={styles.programsHeader}>
            <Text style={styles.sectionTitle}>Our Programs</Text>
            <TouchableOpacity onPress={handleViewAll} style={styles.viewAllBtn}>
              <Text style={styles.viewAll}>View All</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.programsList}
          >
            {PROGRAMS.map((p) => (
              <ProgramCard key={p.id} item={p} onPress={handleViewAll} />
            ))}
          </ScrollView>
        </View>

        {/* ── Find a Center ── */}
        <View style={styles.ctaSection}>
          <LinearGradient
            colors={[COLORS.slate900, '#1e293b']}
            style={styles.ctaCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {/* decorative blobs */}
            <View style={styles.blobRight} />
            <View style={styles.blobLeft} />

            <View style={styles.ctaContent}>
              <Text style={styles.ctaTitle}>Find a Center Near You</Text>
              <Text style={styles.ctaSub}>
                Start your child's journey with a free demo session today.
              </Text>
              <View style={styles.ctaInputRow}>
                <Ionicons name="location-outline" size={20} color={COLORS.textLight} style={styles.ctaInputIcon} />
                <TextInput
                  style={styles.ctaInput}
                  placeholder="Enter your city"
                  placeholderTextColor={COLORS.textLight}
                  value={city}
                  onChangeText={setCity}
                />
              </View>
              <TouchableOpacity
                style={styles.ctaBtn}
                onPress={() => Alert.alert('Search', `Searching centers in: ${city}`)}
                activeOpacity={0.85}
              >
                <Text style={styles.ctaBtnText}>Search Centers</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        <View style={{ height: SPACING.xl }} />
      </ScrollView>

      <BottomNav activeScreen="Home" onNavigate={(s) => navigation.navigate(s)} />
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  scroll: { paddingBottom: 20 },

  // Hero
  hero: { height: 480, width: '100%' },
  heroBg: { flex: 1 },
  heroGrad: { flex: 1, justifyContent: 'flex-end' },
  heroContent: { padding: SPACING.xxl, gap: SPACING.md },
  heroTag: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentOrange,
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  heroTagText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  heroHeading: {
    fontSize: 34,
    fontWeight: '800',
    color: COLORS.white,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  heroSub: {
    color: '#e2e8f0',
    fontSize: 13,
    lineHeight: 20,
    maxWidth: 280,
  },
  heroCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: 16,
    marginTop: SPACING.sm,
    ...SHADOWS.elevated,
  },
  heroCtaText: { color: COLORS.white, fontWeight: '700', fontSize: 15 },
  heroCtaGhost: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.xl,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  heroCtaGhostText: { color: COLORS.white, fontWeight: '700', fontSize: 15 },

  // Metrics
  metricsWrap: { paddingHorizontal: SPACING.lg, marginTop: -28, zIndex: 30 },
  metricsCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl,
    alignItems: 'center',
    justifyContent: 'space-around',
    ...SHADOWS.card,
    borderWidth: 1,
    borderColor: `${COLORS.primary}10`,
  },
  statPill: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 9, fontWeight: '700', color: COLORS.textLight, letterSpacing: 1, marginTop: 2 },
  divider: { width: 1, height: 32, backgroundColor: COLORS.borderLight },

  // Section
  section: { padding: SPACING.xxl, marginTop: SPACING.lg },
  sectionTitle: { fontSize: 22, fontWeight: '700', color: COLORS.textDark, letterSpacing: -0.3 },
  sectionSub: { fontSize: 13, color: COLORS.textMid, marginTop: 2, marginBottom: SPACING.lg },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  featureCard: {
    width: (SCREEN_W - SPACING.xxl * 2 - SPACING.md) / 2,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl,
    borderWidth: 1,
    gap: SPACING.xs,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  featureTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textDark },
  featureDesc: { fontSize: 11, color: COLORS.textMid, lineHeight: 16 },

  // Programs
  programsSection: { paddingTop: SPACING.md },
  programsHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xxl,
    marginBottom: SPACING.md,
  },
  viewAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  viewAll: { color: COLORS.primary, fontSize: 13, fontWeight: '700' },
  programsList: { paddingHorizontal: SPACING.xxl, gap: SPACING.md },
  programCard: {
    width: 270,
    backgroundColor: COLORS.cardBg,
    borderRadius: RADIUS.xxl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.card,
  },
  programImageWrap: { height: 126 },
  programImage: { flex: 1, overflow: 'hidden' },
  programBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
  },
  programBadgeText: { fontSize: 10, fontWeight: '700' },
  programBody: { padding: SPACING.xl, gap: SPACING.xs },
  programTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  programDesc: { fontSize: 12, color: COLORS.textMid, lineHeight: 18 },
  programFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: SPACING.sm },
  programLevel: { fontSize: 13, fontWeight: '700' },
  programArrow: { width: 30, height: 30, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },

  // Find a center CTA
  ctaSection: { paddingHorizontal: SPACING.xxl, marginTop: SPACING.xxl },
  ctaCard: { borderRadius: RADIUS.xxl, padding: SPACING.xxxl, overflow: 'hidden' },
  blobRight: {
    position: 'absolute',
    right: -40,
    bottom: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: `${COLORS.primary}30`,
  },
  blobLeft: {
    position: 'absolute',
    left: -40,
    top: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: `${COLORS.accentOrange}15`,
  },
  ctaContent: { gap: SPACING.md, zIndex: 10 },
  ctaTitle: { fontSize: 22, fontWeight: '700', color: COLORS.white, textAlign: 'center' },
  ctaSub: { fontSize: 13, color: '#94a3b8', textAlign: 'center', lineHeight: 20 },
  ctaInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: SPACING.lg,
    height: 52,
    gap: SPACING.sm,
  },
  ctaInputIcon: { marginRight: 2 },
  ctaInput: { flex: 1, color: COLORS.white, fontSize: 14 },
  ctaBtn: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    paddingVertical: 15,
    alignItems: 'center',
  },
  ctaBtnText: { color: COLORS.textDark, fontWeight: '700', fontSize: 15 },
});

export default HomeScreen;
