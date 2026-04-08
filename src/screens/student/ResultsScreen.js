import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const GRADE_COLORS = { 'A+': '#10b981', 'A': '#22c55e', 'B+': '#6366f1', 'B': '#3b82f6', 'C': '#f59e0b', 'F': '#ef4444' };

const ResultsScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const results = data?.results || [];
  const avgPct = results.length > 0 ? Math.round(results.reduce((a, r) => a + ((r.marksObtained || 0) / r.totalMarks) * 100, 0) / results.length) : 0;

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      {results.length > 0 && (
        <View style={styles.avgCard}><View style={styles.avgCircle}><Text style={styles.avgPct}>{avgPct}%</Text></View>
          <View style={{ flex: 1 }}><Text style={styles.avgTitle}>Overall Average</Text><Text style={styles.avgSub}>{results.length} subjects</Text></View></View>
      )}
      <Text style={styles.sectionTitle}>Subject-wise Results</Text>
      {results.length > 0 ? results.map((r, i) => {
        const pct = r.marksObtained !== null ? Math.round((r.marksObtained / r.totalMarks) * 100) : 0;
        const gradeColor = GRADE_COLORS[r.grade] || COLORS.textMid;
        return (
          <View key={i} style={styles.resultCard}>
            <View style={{ flex: 1 }}><Text style={styles.resultSubject}>{r.subject}</Text>
              {r.examName ? <Text style={styles.resultExam}>{r.examName}</Text> : null}
              <View style={styles.barBg}><View style={[styles.barFill, { width: `${pct}%`, backgroundColor: gradeColor }]} /></View></View>
            <View style={{ alignItems: 'flex-end' }}><Text style={styles.resultMarks}>{r.marksObtained !== null ? r.marksObtained : '—'}/{r.totalMarks}</Text>
              <View style={[styles.gradeBadge, { backgroundColor: `${gradeColor}15` }]}><Text style={[styles.gradeText, { color: gradeColor }]}>{r.grade || '—'}</Text></View></View>
          </View>);
      }) : <View style={styles.empty}><Ionicons name="trophy-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>No results available yet</Text></View>}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  avgCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg, backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.xl, ...SHADOWS.card },
  avgCircle: { width: 72, height: 72, borderRadius: 36, borderWidth: 4, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  avgPct: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  avgTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  avgSub: { fontSize: 13, color: COLORS.textMid, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginTop: SPACING.xl, marginBottom: SPACING.md },
  resultCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg, backgroundColor: COLORS.white, padding: SPACING.lg, borderRadius: RADIUS.lg, marginBottom: SPACING.sm, ...SHADOWS.card },
  resultSubject: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  resultExam: { fontSize: 11, color: COLORS.textLight, marginTop: 2 },
  barBg: { height: 6, backgroundColor: COLORS.borderLight, borderRadius: 3, marginTop: SPACING.sm, width: '100%' },
  barFill: { height: 6, borderRadius: 3 },
  resultMarks: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  gradeBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.full, marginTop: 4 },
  gradeText: { fontSize: 12, fontWeight: '700' },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default ResultsScreen;
