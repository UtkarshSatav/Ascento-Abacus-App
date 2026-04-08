import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, RefreshControl, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const ICON_MAP = { '📅': 'calendar', '🎓': 'school', '💰': 'wallet', '📝': 'document-text' };

const KPICard = ({ item }) => (
  <View style={[styles.kpiCard, { borderLeftColor: item.color }]}>
    <View style={[styles.kpiIcon, { backgroundColor: `${item.color}15` }]}>
      <Ionicons name={ICON_MAP[item.icon] || 'stats-chart'} size={22} color={item.color} />
    </View>
    <Text style={styles.kpiValue}>{item.value}</Text>
    <Text style={styles.kpiLabel}>{item.label}</Text>
    <Text style={styles.kpiSub}>{item.sub}</Text>
  </View>
);

const DashboardScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) {
    return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
  }

  const kpis = data?.kpis || [];
  const timetable = data?.timetable || {};
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const todayIdx = new Date().getDay();
  const todayKey = todayIdx === 0 ? 'Mon' : days[todayIdx - 1] || 'Mon';
  const todayPeriods = timetable[todayKey] || [];

  return (
    <ScrollView
      style={styles.root}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.sectionTitle}>Overview</Text>
      <View style={styles.kpiGrid}>
        {kpis.map((k, i) => <KPICard key={i} item={k} />)}
      </View>

      <Text style={styles.sectionTitle}>Today's Schedule ({todayKey})</Text>
      <View style={styles.card}>
        {todayPeriods.length > 0 ? (
          todayPeriods.map((subject, i) => (
            <View key={i} style={styles.scheduleItem}>
              <View style={[styles.scheduleDot, { backgroundColor: ['#6366f1','#10b981','#f59e0b','#ec4899','#14b8a6','#8b5cf6'][i % 6] }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.scheduleSubject}>{subject}</Text>
                <Text style={styles.scheduleTime}>Period {i + 1}</Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={40} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No classes scheduled today</Text>
          </View>
        )}
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: SPACING.md, marginTop: SPACING.md },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  kpiCard: { width: '48%', backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, borderLeftWidth: 4, ...SHADOWS.card },
  kpiIcon: { width: 40, height: 40, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.sm },
  kpiValue: { fontSize: 24, fontWeight: '800', color: COLORS.textDark },
  kpiLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textMid, marginTop: 2 },
  kpiSub: { fontSize: 11, color: COLORS.textLight, marginTop: 2 },
  card: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, ...SHADOWS.card },
  scheduleItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  scheduleDot: { width: 10, height: 10, borderRadius: 5 },
  scheduleSubject: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  scheduleTime: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  emptyState: { alignItems: 'center', paddingVertical: SPACING.xxxl },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default DashboardScreen;
