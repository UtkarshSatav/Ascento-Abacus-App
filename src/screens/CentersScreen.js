import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';

const CENTERS = [
  {
    id: '1',
    name: 'Ascento Abacus - Dwarka',
    address: 'D-168 C, Patel Garden, Dwarka, New Delhi - 110075',
    phone: '+91 98765 43210',
    programs: ['Abacus Mental Math', 'Vedic Mathematics', 'Calligraphy'],
    timing: 'Mon - Sat, 9:00 AM - 7:00 PM',
  },
  {
    id: '2',
    name: 'Ascento Abacus - Janakpuri',
    address: 'C-5/12, Janakpuri, New Delhi - 110058',
    phone: '+91 98765 43211',
    programs: ['Abacus Mental Math', 'Handwriting Improvement'],
    timing: 'Mon - Sat, 10:00 AM - 6:00 PM',
  },
  {
    id: '3',
    name: 'Ascento Abacus - Rohini',
    address: 'Sector 7, Rohini, New Delhi - 110085',
    phone: '+91 98765 43212',
    programs: ['Abacus Mental Math', 'Vedic Mathematics', 'Brain Gym'],
    timing: 'Mon - Sat, 9:30 AM - 6:30 PM',
  },
];

const CenterCard = ({ center }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <View style={styles.iconCircle}>
        <Ionicons name="location" size={20} color={COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.centerName}>{center.name}</Text>
        <Text style={styles.timing}>{center.timing}</Text>
      </View>
    </View>

    <View style={styles.infoRow}>
      <Ionicons name="navigate-outline" size={16} color={COLORS.textLight} />
      <Text style={styles.infoText}>{center.address}</Text>
    </View>

    <View style={styles.programsWrap}>
      {center.programs.map((p) => (
        <View key={p} style={styles.programBadge}>
          <Text style={styles.programBadgeText}>{p}</Text>
        </View>
      ))}
    </View>

    <View style={styles.cardActions}>
      <TouchableOpacity
        style={styles.actionBtn}
        onPress={() => Linking.openURL(`tel:${center.phone.replace(/\s/g, '')}`)}
      >
        <Ionicons name="call" size={16} color={COLORS.primary} />
        <Text style={styles.actionBtnText}>Call</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.actionBtn, styles.actionBtnFilled]}
        onPress={() => Linking.openURL(
          `https://maps.google.com/?q=${encodeURIComponent(center.address)}`
        )}
      >
        <Ionicons name="map" size={16} color={COLORS.white} />
        <Text style={[styles.actionBtnText, { color: COLORS.white }]}>Directions</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const CentersScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');

  const filtered = CENTERS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.root}>
      <AppHeader title="Our Centers" showBack onBack={() => navigation.navigate('Home')} />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <Ionicons name="location" size={32} color={COLORS.primary} />
          <Text style={styles.heroTitle}>Find a Center Near You</Text>
          <Text style={styles.heroSub}>
            Visit any of our centers for a free demo session. Our educators will be happy to guide you.
          </Text>
        </View>

        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color={COLORS.textLight} />
          <Text style={styles.searchPlaceholder}>
            {filtered.length} center{filtered.length !== 1 ? 's' : ''} available
          </Text>
        </View>

        {filtered.map((c) => (
          <CenterCard key={c.id} center={c} />
        ))}

        <TouchableOpacity
          style={styles.inquiryBtn}
          onPress={() => navigation.navigate('Contact')}
          activeOpacity={0.8}
        >
          <Ionicons name="chatbubble-ellipses" size={18} color={COLORS.white} />
          <Text style={styles.inquiryBtnText}>Don't see your area? Inquire Now</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>

      <BottomNav activeScreen="Centers" onNavigate={(s) => navigation.navigate(s)} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  scroll: { flex: 1, padding: SPACING.lg },
  heroCard: {
    alignItems: 'center', backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.xxl, marginBottom: SPACING.lg, gap: SPACING.sm, ...SHADOWS.card,
  },
  heroTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textDark },
  heroSub: { fontSize: 13, color: COLORS.textMid, textAlign: 'center', lineHeight: 20 },
  searchRow: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm,
    marginBottom: SPACING.lg, paddingHorizontal: SPACING.xs,
  },
  searchPlaceholder: { fontSize: 13, color: COLORS.textLight, fontWeight: '600' },
  card: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    padding: SPACING.lg, marginBottom: SPACING.md, gap: SPACING.md, ...SHADOWS.card,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  iconCircle: {
    width: 44, height: 44, borderRadius: RADIUS.full,
    backgroundColor: `${COLORS.primary}12`, alignItems: 'center', justifyContent: 'center',
  },
  centerName: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  timing: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm, paddingLeft: 2 },
  infoText: { flex: 1, fontSize: 13, color: COLORS.textMid, lineHeight: 19 },
  programsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  programBadge: {
    backgroundColor: `${COLORS.primary}10`, borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
  },
  programBadgeText: { fontSize: 11, fontWeight: '600', color: COLORS.primary },
  cardActions: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.xs },
  actionBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, paddingVertical: SPACING.md, borderRadius: RADIUS.lg,
    borderWidth: 1, borderColor: COLORS.borderLight, backgroundColor: COLORS.white,
  },
  actionBtnFilled: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  actionBtnText: { fontSize: 13, fontWeight: '600', color: COLORS.primary },
  inquiryBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, backgroundColor: COLORS.primary, borderRadius: RADIUS.xl,
    paddingVertical: SPACING.lg, marginTop: SPACING.md, ...SHADOWS.elevated,
  },
  inquiryBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
});

export default CentersScreen;
