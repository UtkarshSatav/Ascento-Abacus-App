import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const AttendanceScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const att = data?.attendance || { overall: 0, bySubject: [], records: [] };
  const getStatusColor = (status) => status === 'present' ? COLORS.green : status === 'late' ? COLORS.accentOrange : '#ef4444';

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      <View style={styles.overallCard}>
        <View style={styles.overallCircle}><Text style={styles.overallPct}>{att.overall}%</Text></View>
        <View style={{ flex: 1 }}><Text style={styles.overallTitle}>Overall Attendance</Text>
          <Text style={styles.overallSub}>{att.overall >= 85 ? 'Great! You are on target.' : 'Below 85% threshold.'}</Text></View>
      </View>
      <View style={styles.statsRow}>
        {[{ label: 'Present', count: att.records.filter(r => r.status === 'present').length, color: COLORS.green },
          { label: 'Absent', count: att.records.filter(r => r.status === 'absent').length, color: '#ef4444' },
          { label: 'Late', count: att.records.filter(r => r.status === 'late').length, color: COLORS.accentOrange }
        ].map((s, i) => (
          <View key={i} style={[styles.statCard, { borderTopColor: s.color }]}>
            <Text style={[styles.statCount, { color: s.color }]}>{s.count}</Text><Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Recent Records</Text>
      {att.records.length > 0 ? att.records.slice(0, 30).map((r, i) => (
        <View key={i} style={styles.recordRow}>
          <View style={[styles.recordDot, { backgroundColor: getStatusColor(r.status) }]} />
          <Text style={styles.recordDate}>{r.date}</Text>
          <View style={[styles.recordBadge, { backgroundColor: `${getStatusColor(r.status)}15` }]}>
            <Text style={[styles.recordStatus, { color: getStatusColor(r.status) }]}>{r.status.charAt(0).toUpperCase() + r.status.slice(1)}</Text>
          </View>
        </View>
      )) : <View style={styles.empty}><Ionicons name="calendar-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>No attendance records yet</Text></View>}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  overallCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg, backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.xl, ...SHADOWS.card },
  overallCircle: { width: 72, height: 72, borderRadius: 36, borderWidth: 4, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  overallPct: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  overallTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  overallSub: { fontSize: 13, color: COLORS.textMid, marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  statCard: { flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.md, padding: SPACING.md, alignItems: 'center', borderTopWidth: 3, ...SHADOWS.card },
  statCount: { fontSize: 22, fontWeight: '800' },
  statLabel: { fontSize: 11, color: COLORS.textMid, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginTop: SPACING.xl, marginBottom: SPACING.md },
  recordRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.white, padding: SPACING.md, borderRadius: RADIUS.md, marginBottom: SPACING.xs, ...SHADOWS.card },
  recordDot: { width: 8, height: 8, borderRadius: 4 },
  recordDate: { flex: 1, fontSize: 14, color: COLORS.textDark },
  recordBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 3, borderRadius: RADIUS.full },
  recordStatus: { fontSize: 11, fontWeight: '600' },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default AttendanceScreen;
