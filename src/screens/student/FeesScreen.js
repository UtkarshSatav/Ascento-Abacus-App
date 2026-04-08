import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const FeesScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const fees = data?.fees || [];
  const totalPending = fees.filter(f => f.status === 'Pending').reduce((a, f) => a + f.amount, 0);
  const totalPaid = fees.filter(f => f.status === 'Paid').reduce((a, f) => a + f.amount, 0);

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      <View style={styles.summaryRow}>
        <View style={[styles.summaryCard, { borderLeftColor: '#ef4444' }]}><Text style={styles.summaryLabel}>Pending</Text>
          <Text style={[styles.summaryAmount, { color: '#ef4444' }]}>{totalPending > 0 ? `₹${totalPending.toLocaleString('en-IN')}` : '₹0'}</Text></View>
        <View style={[styles.summaryCard, { borderLeftColor: COLORS.green }]}><Text style={styles.summaryLabel}>Paid</Text>
          <Text style={[styles.summaryAmount, { color: COLORS.green }]}>₹{totalPaid.toLocaleString('en-IN')}</Text></View>
      </View>
      <Text style={styles.sectionTitle}>Fee Details</Text>
      {fees.length > 0 ? fees.map((f, i) => (
        <View key={i} style={styles.feeCard}>
          <View style={[styles.feeIcon, { backgroundColor: f.status === 'Paid' ? `${COLORS.green}15` : '#ef444415' }]}>
            <Ionicons name={f.status === 'Paid' ? 'checkmark-circle' : 'time'} size={22} color={f.status === 'Paid' ? COLORS.green : '#ef4444'} /></View>
          <View style={{ flex: 1 }}><Text style={styles.feeType}>{f.type}</Text><Text style={styles.feeDue}>Due: {f.due}</Text></View>
          <View style={{ alignItems: 'flex-end' }}><Text style={styles.feeAmount}>₹{f.amount.toLocaleString('en-IN')}</Text>
            <View style={[styles.feeBadge, { backgroundColor: f.status === 'Paid' ? `${COLORS.green}15` : '#ef444415' }]}>
              <Text style={[styles.feeBadgeText, { color: f.status === 'Paid' ? COLORS.green : '#ef4444' }]}>{f.status}</Text></View></View>
        </View>
      )) : <View style={styles.empty}><Ionicons name="wallet-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>No fee records found</Text></View>}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  summaryRow: { flexDirection: 'row', gap: SPACING.sm },
  summaryCard: { flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, borderLeftWidth: 4, ...SHADOWS.card },
  summaryLabel: { fontSize: 13, color: COLORS.textMid },
  summaryAmount: { fontSize: 22, fontWeight: '800', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginTop: SPACING.xl, marginBottom: SPACING.md },
  feeCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.white, padding: SPACING.lg, borderRadius: RADIUS.lg, marginBottom: SPACING.sm, ...SHADOWS.card },
  feeIcon: { width: 44, height: 44, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  feeType: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  feeDue: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  feeAmount: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  feeBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.full, marginTop: 4 },
  feeBadgeText: { fontSize: 10, fontWeight: '700' },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default FeesScreen;
