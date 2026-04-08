import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const PERIOD_COLORS = ['#6366f1','#10b981','#f59e0b','#ec4899','#14b8a6','#8b5cf6','#06b6d4','#f97316'];

const TimetableScreen = ({ data, loading, onRefresh }) => {
  const todayIdx = new Date().getDay();
  const [selectedDay, setSelectedDay] = useState(DAYS[todayIdx === 0 ? 0 : todayIdx - 1] || 'Mon');

  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const timetable = data?.timetable || {};
  const periods = timetable[selectedDay] || [];

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayTabs}>
        {DAYS.map(day => (
          <TouchableOpacity key={day} style={[styles.dayTab, selectedDay === day && styles.dayTabActive]} onPress={() => setSelectedDay(day)}>
            <Text style={[styles.dayTabText, selectedDay === day && styles.dayTabTextActive]}>{day}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {periods.length > 0 ? periods.map((subject, i) => (
        <View key={i} style={styles.periodCard}>
          <View style={[styles.periodNum, { backgroundColor: `${PERIOD_COLORS[i % PERIOD_COLORS.length]}15` }]}>
            <Text style={[styles.periodNumText, { color: PERIOD_COLORS[i % PERIOD_COLORS.length] }]}>P{i + 1}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.periodSubject}>{subject}</Text>
            <Text style={styles.periodTime}>Period {i + 1}</Text>
          </View>
          <View style={[styles.periodDot, { backgroundColor: PERIOD_COLORS[i % PERIOD_COLORS.length] }]} />
        </View>
      )) : (
        <View style={styles.empty}><Ionicons name="time-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>No classes on {selectedDay}</Text></View>
      )}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  dayTabs: { marginBottom: SPACING.lg },
  dayTab: { paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, borderRadius: RADIUS.full, backgroundColor: COLORS.white, marginRight: SPACING.sm, ...SHADOWS.card },
  dayTabActive: { backgroundColor: COLORS.primary },
  dayTabText: { fontSize: 14, fontWeight: '600', color: COLORS.textMid },
  dayTabTextActive: { color: COLORS.white },
  periodCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.white, padding: SPACING.lg, borderRadius: RADIUS.lg, marginBottom: SPACING.sm, ...SHADOWS.card },
  periodNum: { width: 44, height: 44, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  periodNumText: { fontSize: 14, fontWeight: '800' },
  periodSubject: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  periodTime: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  periodDot: { width: 8, height: 8, borderRadius: 4 },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default TimetableScreen;
