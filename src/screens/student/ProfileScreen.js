import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const InfoItem = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    <View style={styles.infoIcon}><Ionicons name={icon} size={18} color={COLORS.primary} /></View>
    <View style={{ flex: 1 }}><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue}>{value || '—'}</Text></View>
  </View>
);

const ProfileScreen = ({ data, loading, onRefresh }) => {
  if (loading && !data) return <View style={styles.center}><ActivityIndicator size="large" color={COLORS.primary} /></View>;

  const profile = data?.profile;
  if (!profile) return <View style={styles.center}><Ionicons name="person-outline" size={48} color={COLORS.textLight} /><Text style={styles.emptyText}>Profile not available</Text></View>;

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      <View style={styles.headerCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{profile.avatar}</Text></View>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.id}>ID: {profile.id}</Text>
        {profile.class ? <Text style={styles.classLabel}>{profile.class}</Text> : null}
      </View>
      <Text style={styles.sectionTitle}>Personal Details</Text>
      <View style={styles.card}>
        <InfoItem icon="calendar-outline" label="Date of Birth" value={profile.dob} />
        <InfoItem icon="male-female-outline" label="Gender" value={profile.gender} />
        <InfoItem icon="water-outline" label="Blood Group" value={profile.blood} />
        <InfoItem icon="location-outline" label="Address" value={profile.address} />
        <InfoItem icon="time-outline" label="Joined" value={profile.joined} />
      </View>
      <Text style={styles.sectionTitle}>Contact Information</Text>
      <View style={styles.card}>
        <InfoItem icon="mail-outline" label="Email" value={profile.email} />
        <InfoItem icon="call-outline" label="Phone" value={profile.phone} />
      </View>
      <Text style={styles.sectionTitle}>Parent / Guardian</Text>
      <View style={styles.card}>
        <InfoItem icon="people-outline" label="Name" value={profile.parent} />
        <InfoItem icon="call-outline" label="Phone" value={profile.parentPhone} />
        <InfoItem icon="mail-outline" label="Email" value={profile.parentEmail} />
      </View>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  headerCard: { backgroundColor: COLORS.white, borderRadius: RADIUS.xl, padding: SPACING.xxl, alignItems: 'center', ...SHADOWS.card },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: `${COLORS.primary}15`, alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.md },
  avatarText: { fontSize: 28, fontWeight: '800', color: COLORS.primary },
  name: { fontSize: 22, fontWeight: '800', color: COLORS.textDark },
  id: { fontSize: 13, color: COLORS.textMid, marginTop: 4 },
  classLabel: { fontSize: 13, fontWeight: '600', color: COLORS.primary, backgroundColor: `${COLORS.primary}10`, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: RADIUS.full, marginTop: SPACING.sm },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark, marginTop: SPACING.xl, marginBottom: SPACING.md },
  card: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.md, ...SHADOWS.card },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, paddingVertical: SPACING.md, paddingHorizontal: SPACING.sm, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  infoIcon: { width: 36, height: 36, borderRadius: RADIUS.md, backgroundColor: `${COLORS.primary}08`, alignItems: 'center', justifyContent: 'center' },
  infoLabel: { fontSize: 11, color: COLORS.textLight, marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  emptyText: { fontSize: 14, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default ProfileScreen;
