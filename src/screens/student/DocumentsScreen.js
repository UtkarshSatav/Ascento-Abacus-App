import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const DOC_ICONS = { 'Admit Card': 'id-card', 'Report Card': 'document-text', 'Certificate': 'ribbon' };

const DocumentsScreen = ({ data, loading, onRefresh }) => {
  const documents = data?.documents || [];

  const handleDownload = (doc) => {
    if (doc.url) {
      Linking.openURL(doc.url);
    } else {
      Alert.alert(
        'Download',
        `"${doc.name}" will be available for download once uploaded by your institution. Please contact your center if you need this document urgently.`
      );
    }
  };

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={!!loading} onRefresh={onRefresh} colors={[COLORS.primary]} />}>
      {documents.length > 0 ? documents.map((d, i) => (
        <TouchableOpacity key={i} style={styles.card} onPress={() => handleDownload(d)} activeOpacity={0.7}>
          <View style={[styles.icon, { backgroundColor: `${COLORS.primary}15` }]}>
            <Ionicons name={DOC_ICONS[d.type] || 'folder'} size={22} color={COLORS.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.docName}>{d.name}</Text>
            <Text style={styles.docMeta}>{d.type} - {d.date}{d.size ? ` - ${d.size}` : ''}</Text>
          </View>
          <View style={styles.downloadBtn}>
            <Ionicons name="download-outline" size={20} color={COLORS.primary} />
          </View>
        </TouchableOpacity>
      )) : (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="documents-outline" size={56} color={COLORS.textLight} />
          </View>
          <Text style={styles.emptyTitle}>No Documents Yet</Text>
          <Text style={styles.emptyText}>
            Your admit cards, report cards, and certificates will appear here once uploaded by your institution.
          </Text>
        </View>
      )}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.white, padding: SPACING.lg,
    borderRadius: RADIUS.lg, marginBottom: SPACING.sm, ...SHADOWS.card,
  },
  icon: {
    width: 44, height: 44, borderRadius: RADIUS.md,
    alignItems: 'center', justifyContent: 'center',
  },
  docName: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  docMeta: { fontSize: 12, color: COLORS.textLight, marginTop: 2 },
  downloadBtn: {
    width: 36, height: 36, borderRadius: RADIUS.md,
    backgroundColor: `${COLORS.primary}10`,
    alignItems: 'center', justifyContent: 'center',
  },
  empty: { alignItems: 'center', paddingVertical: SPACING.xxxl },
  emptyIcon: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: `${COLORS.primary}08`,
    alignItems: 'center', justifyContent: 'center', marginBottom: SPACING.lg,
  },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textDark, marginBottom: SPACING.sm },
  emptyText: {
    fontSize: 14, color: COLORS.textMid, textAlign: 'center',
    lineHeight: 22, paddingHorizontal: SPACING.xl,
  },
});

export default DocumentsScreen;
