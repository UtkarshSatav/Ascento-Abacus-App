import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';
import { COLORS, SPACING } from '../theme';

const CentersScreen = ({ navigation }) => (
  <View style={styles.root}>
    <AppHeader title="Centers" showBack onBack={() => navigation.navigate('Home')} />
    <View style={styles.body}>
      <Ionicons name="location" size={64} color={COLORS.primary} />
      <Text style={styles.title}>Find a Center</Text>
      <Text style={styles.sub}>Interactive center map coming soon!</Text>
    </View>
    <BottomNav activeScreen="Centers" onNavigate={(s) => navigation.navigate(s)} />
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: SPACING.lg, padding: SPACING.xxl },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.textDark },
  sub: { fontSize: 14, color: COLORS.textMid, textAlign: 'center' },
});

export default CentersScreen;
