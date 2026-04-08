import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';

/**
 * AppHeader – reusable sticky top bar.
 *
 * Props:
 *  title      – string shown in the center (or right of logo on home)
 *  showLogo   – bool, shows the branded calculate logo (Home screen)
 *  showBack   – bool, shows a back arrow (inner screens)
 *  showShare  – bool, shows share icon
 *  showProfile– bool, shows profile avatar icon
 *  onBack     – callback for back press
 *  onShare    – callback for share press
 *  onProfile  – callback for profile press
 */
const AppHeader = ({
  title,
  showLogo = false,
  showBack = false,
  showShare = false,
  showProfile = false,
  onBack,
  onShare,
  onProfile,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: (insets.top || 0) + SPACING.sm }]}>
      {/* Left side */}
      <View style={styles.left}>
        {showBack && (
          <TouchableOpacity style={styles.iconBtn} onPress={onBack} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={22} color={COLORS.textDark} />
          </TouchableOpacity>
        )}
        {showLogo && (
          <View style={styles.logoRow}>
            <View style={styles.logoBadge}>
              <Ionicons name="calculator" size={20} color={COLORS.white} />
            </View>
            <Text style={styles.logoText}>Ascento Abacus</Text>
          </View>
        )}
      </View>

      {/* Center title */}
      {title ? (
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View />
      )}

      {/* Right side */}
      <View style={styles.right}>
        {showShare && (
          <TouchableOpacity style={styles.iconBtn} onPress={onShare} activeOpacity={0.7}>
            <Ionicons name="share-social-outline" size={22} color={COLORS.textDark} />
          </TouchableOpacity>
        )}
        {showProfile && (
          <TouchableOpacity style={styles.iconBtn} onPress={onProfile} activeOpacity={0.7}>
            <Ionicons name="person-circle-outline" size={26} color={COLORS.textMid} />
          </TouchableOpacity>
        )}
        {!showShare && !showProfile && <View style={styles.iconBtn} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderBottomWidth: 1,
    borderBottomColor: `${COLORS.primary}18`,
    ...SHADOWS.nav,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 40,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 40,
    justifyContent: 'flex-end',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  logoBadge: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: -0.3,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.textDark,
    letterSpacing: -0.2,
    marginHorizontal: SPACING.sm,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AppHeader;
