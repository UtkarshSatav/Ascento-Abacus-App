import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const STATUS_STYLES = {
  Upcoming: { bg: `${COLORS.primary}15`, color: COLORS.primary, icon: 'time-outline' },
  Ongoing: { bg: `${COLORS.accentOrange}15`, color: COLORS.accentOrange, icon: 'play-circle-outline' },
  Completed: { bg: `${COLORS.green}15`, color: COLORS.green, icon: 'checkmark-circle-outline' },
  Scheduled: { bg: `${COLORS.textLight}20`, color: COLORS.textMid, icon: 'calendar-outline' },
};

const ExamsScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const exams = data?.exams || [];
  const upcoming = exams.filter(e => e.status === 'Upcoming' || e.status === 'Ongoing');
  const past = exams.filter(e => e.status === 'Completed');

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      {upcoming.length > 0 && <><Text style={styles.sectionTitle}>Upcoming Exams</Text>
        {upcoming.map((e, i) => { const st = STATUS_STYLES[e.status] || STATUS_STYLES.Scheduled; return (
          <View key={i} style={styles.examCard}><View style={styles.examHeader}><View style={{ flex: 1 }}><Text style={styles.examName}>{e.name}</Text><Text style={styles.examDates}>{e.dates}</Text></View>
          <View style={[styles.statusBadge, { backgroundColor: st.bg }]}><Ionicons name={st.icon} size={14} color={st.color} /><Text style={[styles.statusText, { color: st.color }]}>{e.status}</Text></View></View>
          {e.duration ? <Text style={styles.examDuration}>{e.duration}</Text> : null}</View>); })}</>}
      {past.length > 0 && <><Text style={styles.sectionTitle}>Past Exams</Text>
        {past.map((e, i) => { const st = STATUS_STYLES.Completed; return (
          <View key={i} style={styles.examCard}><View style={styles.examHeader}><View style={{ flex: 1 }}><Text style={styles.examName}>{e.name}</Text><Text style={styles.examDates}>{e.dates}</Text></View>
          <View style={[styles.statusBadge, { backgroundColor: st.bg }]}><Ionicons name={st.icon} size={14} color={st.color} /><Text style={[styles.statusText, { color: st.color }]}>{e.status}</Text></View></View></View>); })}</>}
      {exams.length === 0 && <View style={styles.empty}><Ionicons name="school-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>No exams scheduled</Text></View>}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: SPACING.md, marginTop: SPACING.md },
  examCard: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, marginBottom: SPACING.sm, ...SHADOWS.card },
  examHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.sm },
  examName: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  examDates: { fontSize: 13, color: COLORS.textMid, marginTop: 4 },
  examDuration: { fontSize: 12, color: COLORS.textLight, marginTop: SPACING.sm },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: RADIUS.full },
  statusText: { fontSize: 11, fontWeight: '600' },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default ExamsScreen;
