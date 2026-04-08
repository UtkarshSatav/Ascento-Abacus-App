import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const TeachersScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const teachers = data?.teachers || [];

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      {teachers.length > 0 ? teachers.map((t, i) => (
        <View key={i} style={styles.card}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{t.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</Text></View>
          <View style={{ flex: 1 }}><Text style={styles.name}>{t.name}</Text><Text style={styles.subject}>{t.subject}</Text>
            {t.exp ? <Text style={styles.exp}>{t.exp} experience</Text> : null}</View>
          <View style={styles.actions}>
            {t.phone ? <TouchableOpacity style={styles.actionBtn} onPress={() => Linking.openURL(`tel:${t.phone}`)}><Ionicons name="call" size={18} color={COLORS.primary} /></TouchableOpacity> : null}
            {t.email ? <TouchableOpacity style={styles.actionBtn} onPress={() => Linking.openURL(`mailto:${t.email}`)}><Ionicons name="mail" size={18} color={COLORS.accentOrange} /></TouchableOpacity> : null}
          </View>
        </View>
      )) : <View style={styles.empty}><Ionicons name="people-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>No teacher information available</Text></View>}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.white, padding: SPACING.lg, borderRadius: RADIUS.lg, marginBottom: SPACING.sm, ...SHADOWS.card },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: `${COLORS.primary}15`, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 16, fontWeight: '700', color: COLORS.primary },
  name: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  subject: { fontSize: 13, color: COLORS.textMid, marginTop: 2 },
  exp: { fontSize: 11, color: COLORS.textLight, marginTop: 2 },
  actions: { flexDirection: 'row', gap: SPACING.sm },
  actionBtn: { width: 36, height: 36, borderRadius: RADIUS.full, backgroundColor: COLORS.backgroundLight, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default TeachersScreen;
