import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const TYPE_STYLES = {
  Announcement: { icon: 'megaphone', color: COLORS.primary },
  Reminder: { icon: 'alarm', color: COLORS.accentOrange },
  Event: { icon: 'calendar', color: COLORS.purple },
};

const NotificationsScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const notifications = data?.notifications || [];

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      {notifications.length > 0 ? notifications.map((n, i) => {
        const ts = TYPE_STYLES[n.type] || TYPE_STYLES.Announcement;
        return (
          <View key={i} style={[styles.card, !n.read && styles.cardUnread]}>
            <View style={[styles.iconWrap, { backgroundColor: `${ts.color}15` }]}><Ionicons name={ts.icon} size={20} color={ts.color} /></View>
            <View style={{ flex: 1 }}>
              <View style={styles.cardHeader}>
                <View style={[styles.typeBadge, { backgroundColor: `${ts.color}15` }]}><Text style={[styles.typeText, { color: ts.color }]}>{n.type}</Text></View>
                <Text style={styles.time}>{n.time}</Text></View>
              <Text style={styles.title}>{n.title}</Text>
              {n.body ? <Text style={styles.body} numberOfLines={2}>{n.body}</Text> : null}
            </View>
            {!n.read && <View style={styles.unreadDot} />}
          </View>);
      }) : <View style={styles.empty}><Ionicons name="notifications-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>No notifications yet</Text></View>}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { flexDirection: 'row', alignItems: 'flex-start', gap: SPACING.md, backgroundColor: COLORS.white, padding: SPACING.lg, borderRadius: RADIUS.lg, marginBottom: SPACING.sm, ...SHADOWS.card },
  cardUnread: { borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  iconWrap: { width: 40, height: 40, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: 4 },
  typeBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.full },
  typeText: { fontSize: 10, fontWeight: '700' },
  time: { fontSize: 11, color: COLORS.textLight },
  title: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  body: { fontSize: 13, color: COLORS.textMid, marginTop: 4, lineHeight: 19 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary, marginTop: 4 },
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default NotificationsScreen;
