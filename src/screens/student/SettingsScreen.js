import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert,
  TextInput, ActivityIndicator, Modal, Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { changePassword } from '../../services/api';

const SettingsScreen = ({ onLogout }) => {
  const { logout } = useAuth();
  const [showChangePass, setShowChangePass] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPass || !newPass) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (newPass !== confirmPass) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }
    if (newPass.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await changePassword(currentPass, newPass);
      Alert.alert('Success', 'Password changed successfully');
      setShowChangePass(false);
      setCurrentPass(''); setNewPass(''); setConfirmPass('');
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          if (onLogout) onLogout();
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Account</Text>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => setShowChangePass(!showChangePass)}
      >
        <View style={[styles.menuIcon, { backgroundColor: `${COLORS.primary}15` }]}>
          <Ionicons name="lock-closed" size={20} color={COLORS.primary} />
        </View>
        <Text style={styles.menuText}>Change Password</Text>
        <Ionicons name={showChangePass ? 'chevron-up' : 'chevron-forward'} size={18} color={COLORS.textLight} />
      </TouchableOpacity>

      {showChangePass && (
        <View style={styles.passForm}>
          <View style={styles.passInput}>
            <TextInput
              style={styles.input}
              placeholder="Current Password"
              placeholderTextColor={COLORS.textLight}
              secureTextEntry
              value={currentPass}
              onChangeText={setCurrentPass}
            />
          </View>
          <View style={styles.passInput}>
            <TextInput
              style={styles.input}
              placeholder="New Password"
              placeholderTextColor={COLORS.textLight}
              secureTextEntry
              value={newPass}
              onChangeText={setNewPass}
            />
          </View>
          <View style={styles.passInput}>
            <TextInput
              style={styles.input}
              placeholder="Confirm New Password"
              placeholderTextColor={COLORS.textLight}
              secureTextEntry
              value={confirmPass}
              onChangeText={setConfirmPass}
            />
          </View>
          <TouchableOpacity
            style={[styles.passBtn, loading && { opacity: 0.7 }]}
            onPress={handleChangePassword}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.passBtnText}>Update Password</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      <Text style={[styles.sectionTitle, { marginTop: SPACING.xxl }]}>Support</Text>

      <TouchableOpacity style={styles.menuItem} onPress={() => setShowHelp(true)}>
        <View style={[styles.menuIcon, { backgroundColor: `${COLORS.green}15` }]}>
          <Ionicons name="help-circle" size={20} color={COLORS.green} />
        </View>
        <Text style={styles.menuText}>Help & Support</Text>
        <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem} onPress={() => setShowAbout(true)}>
        <View style={[styles.menuIcon, { backgroundColor: `${COLORS.purple}15` }]}>
          <Ionicons name="information-circle" size={20} color={COLORS.purple} />
        </View>
        <Text style={styles.menuText}>About Ascento Abacus</Text>
        <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Ascento Abacus v1.0.0</Text>

      {/* Help & Support Modal */}
      <Modal visible={showHelp} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Help & Support</Text>
              <TouchableOpacity onPress={() => setShowHelp(false)}>
                <Ionicons name="close-circle" size={28} color={COLORS.textLight} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <TouchableOpacity style={styles.helpItem} onPress={() => Linking.openURL('tel:+919876543210')}>
                <View style={[styles.helpIcon, { backgroundColor: `${COLORS.primary}12` }]}>
                  <Ionicons name="call" size={20} color={COLORS.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.helpLabel}>Call Support</Text>
                  <Text style={styles.helpSub}>+91 98765 43210</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.helpItem} onPress={() => Linking.openURL('mailto:info@ascentoabacus.com')}>
                <View style={[styles.helpIcon, { backgroundColor: `${COLORS.accentOrange}12` }]}>
                  <Ionicons name="mail" size={20} color={COLORS.accentOrange} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.helpLabel}>Email Us</Text>
                  <Text style={styles.helpSub}>info@ascentoabacus.com</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.helpItem} onPress={() => Linking.openURL('https://wa.me/919876543210')}>
                <View style={[styles.helpIcon, { backgroundColor: `${COLORS.whatsapp}12` }]}>
                  <Ionicons name="logo-whatsapp" size={20} color={COLORS.whatsapp} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.helpLabel}>WhatsApp</Text>
                  <Text style={styles.helpSub}>Quick chat support</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
              </TouchableOpacity>
              <View style={styles.helpNote}>
                <Ionicons name="time" size={16} color={COLORS.textLight} />
                <Text style={styles.helpNoteText}>Support hours: Mon-Sat, 9:00 AM - 7:00 PM</Text>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* About Modal */}
      <Modal visible={showAbout} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>About Ascento Abacus</Text>
              <TouchableOpacity onPress={() => setShowAbout(false)}>
                <Ionicons name="close-circle" size={28} color={COLORS.textLight} />
              </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={{ alignItems: 'center', marginBottom: SPACING.xl }}>
                <View style={styles.aboutLogo}>
                  <Ionicons name="calculator" size={36} color={COLORS.white} />
                </View>
                <Text style={{ fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginTop: SPACING.md }}>Ascento Abacus</Text>
                <Text style={{ fontSize: 13, color: COLORS.textLight }}>Version 1.0.0</Text>
              </View>
              <Text style={styles.aboutText}>
                Ascento Abacus is a leading education platform dedicated to developing mental math skills
                in children through the ancient art of Abacus and modern cognitive science.
              </Text>
              <Text style={styles.aboutText}>
                With 50+ centers and 145,000+ lives impacted, we empower young minds with our scientifically
                proven 2-hand methodology for whole-brain development.
              </Text>
              <Text style={styles.aboutText}>
                D-168 C, Patel Garden, Dwarka, New Delhi{'\n'}
                info@ascentoabacus.com
              </Text>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight, padding: SPACING.lg },
  sectionTitle: {
    fontSize: 16, fontWeight: '700', color: COLORS.textDark,
    marginBottom: SPACING.md, marginTop: SPACING.md,
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.white, padding: SPACING.lg,
    borderRadius: RADIUS.lg, marginBottom: SPACING.sm, ...SHADOWS.card,
  },
  menuIcon: {
    width: 40, height: 40, borderRadius: RADIUS.md,
    alignItems: 'center', justifyContent: 'center',
  },
  menuText: { flex: 1, fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  passForm: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
    padding: SPACING.lg, marginBottom: SPACING.sm, gap: SPACING.md, ...SHADOWS.card,
  },
  passInput: {
    backgroundColor: COLORS.backgroundLight, borderRadius: RADIUS.md,
    borderWidth: 1, borderColor: COLORS.borderLight, height: 48,
  },
  input: { flex: 1, fontSize: 14, color: COLORS.textDark, paddingHorizontal: SPACING.md },
  passBtn: {
    backgroundColor: COLORS.primary, borderRadius: RADIUS.md,
    height: 46, alignItems: 'center', justifyContent: 'center',
  },
  passBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: SPACING.sm, backgroundColor: '#ef444410', borderRadius: RADIUS.lg,
    padding: SPACING.lg, marginTop: SPACING.xxxl, borderWidth: 1, borderColor: '#ef444430',
  },
  logoutText: { fontSize: 15, fontWeight: '700', color: '#ef4444' },
  version: { textAlign: 'center', fontSize: 12, color: COLORS.textLight, marginTop: SPACING.xl },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: COLORS.white, borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl, padding: SPACING.xxl, maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textDark },
  helpItem: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    padding: SPACING.lg, backgroundColor: COLORS.backgroundLight,
    borderRadius: RADIUS.lg, marginBottom: SPACING.sm,
  },
  helpIcon: {
    width: 44, height: 44, borderRadius: RADIUS.md,
    alignItems: 'center', justifyContent: 'center',
  },
  helpLabel: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  helpSub: { fontSize: 12, color: COLORS.textMid, marginTop: 2 },
  helpNote: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.sm,
    marginTop: SPACING.lg, justifyContent: 'center',
  },
  helpNoteText: { fontSize: 12, color: COLORS.textLight },
  aboutLogo: {
    width: 64, height: 64, borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
  },
  aboutText: { fontSize: 14, color: COLORS.textMid, lineHeight: 22, marginBottom: SPACING.lg },
});

export default SettingsScreen;
