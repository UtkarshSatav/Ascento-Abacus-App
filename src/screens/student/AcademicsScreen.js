import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const InfoRow = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon} size={18} color={COLORS.primary} />
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value || '—'}</Text>
  </View>
);

const AcademicsScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const profile = data?.profile || {};
  const subjects = (data?.subjects || []).map((s, i) => ({
    ...s,
    color: ['#6366f1','#10b981','#f59e0b','#ec4899','#14b8a6','#8b5cf6'][i % 6],
  }));

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Class Information</Text>
        <InfoRow icon="school-outline" label="Class" value={profile.class} />
        <InfoRow icon="globe-outline" label="Domain" value={profile.domainName} />
        <InfoRow icon="id-card-outline" label="Roll Number" value={profile.roll} />
        <InfoRow icon="id-card-outline" label="Student ID" value={profile.id} />
        <InfoRow icon="time-outline" label="Joined" value={profile.joined} />
      </View>
      <Text style={styles.sectionTitle}>Subjects ({subjects.length})</Text>
      {subjects.length > 0 ? subjects.map((s, i) => (
        <View key={i} style={styles.subjectCard}>
          <View style={[styles.subjectDot, { backgroundColor: s.color }]} />
          <View style={{ flex: 1 }}>
            <Text style={styles.subjectName}>{s.name}</Text>
            <Text style={styles.subjectTeacher}>{s.teacher}</Text>
          </View>
          <Text style={styles.subjectCode}>{s.code}</Text>
        </View>
      )) : (
        <View style={styles.empty}><Ionicons name="book-outline" size={40} color={COLORS.textLight} /><Text style={styles.emptyText}>No subjects assigned yet</Text></View>
      )}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.xl, ...SHADOWS.card },
  cardTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: SPACING.lg },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  infoLabel: { flex: 1, fontSize: 14, color: COLORS.textMid },
  infoValue: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginTop: SPACING.xl, marginBottom: SPACING.md },
  subjectCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.white, padding: SPACING.lg, borderRadius: RADIUS.md, marginBottom: SPACING.sm, ...SHADOWS.card },
  subjectDot: { width: 8, height: 36, borderRadius: 4 },
  subjectName: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  subjectTeacher: { fontSize: 12, color: COLORS.textMid, marginTop: 2 },
  subjectCode: { fontSize: 12, fontWeight: '600', color: COLORS.textLight, backgroundColor: COLORS.backgroundLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.sm },
  empty: { alignItems: 'center', paddingVertical: SPACING.xxxl },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default AcademicsScreen;
