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

const TAB_ITEMS = [
  { name: 'Home',      icon: 'home-outline',      iconActive: 'home',          screen: 'Home' },
  { name: 'Programs',  icon: 'book-outline',      iconActive: 'book',          screen: 'Programs' },
  { name: 'Contact',   icon: 'chatbubble-outline', iconActive: 'chatbubble',   screen: 'Contact' },
  { name: 'Franchise', icon: 'business-outline',  iconActive: 'business',      screen: 'Training' },
  { name: 'Portal',    icon: 'school-outline',    iconActive: 'school',        screen: 'StudentPortal' },
];

const BottomNav = ({ activeScreen, onNavigate }) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || SPACING.md }]}>
      {TAB_ITEMS.map((item) => {
        const isActive = activeScreen === item.screen;
        return (
          <TouchableOpacity
            key={item.screen}
            style={styles.tab}
            onPress={() => onNavigate(item.screen)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
              <Ionicons
                name={isActive ? item.iconActive : item.icon}
                size={24}
                color={isActive ? COLORS.primary : COLORS.textLight}
              />
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    ...SHADOWS.nav,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: COLORS.primaryLight,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.textLight,
  },
  labelActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});

export default BottomNav;
