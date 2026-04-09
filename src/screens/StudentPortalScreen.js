import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';
import { useAuth } from '../context/AuthContext';
import { StudentDataProvider, useStudentData } from '../context/StudentDataContext';

import DashboardScreen from './student/DashboardScreen';
import AcademicsScreen from './student/AcademicsScreen';
import TimetableScreen from './student/TimetableScreen';
import ExamsScreen from './student/ExamsScreen';
import AttendanceScreen from './student/AttendanceScreen';
import FeesScreen from './student/FeesScreen';
import ResultsScreen from './student/ResultsScreen';
import TeachersScreen from './student/TeachersScreen';
import NotificationsScreen from './student/NotificationsScreen';
import DocumentsScreen from './student/DocumentsScreen';
import ProfileScreen from './student/ProfileScreen';
import SettingsScreen from './student/SettingsScreen';

const TABS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'grid-outline', iconActive: 'grid' },
  { key: 'academics', label: 'Academics', icon: 'school-outline', iconActive: 'school' },
  { key: 'timetable', label: 'Timetable', icon: 'time-outline', iconActive: 'time' },
  { key: 'exams', label: 'Exams', icon: 'document-text-outline', iconActive: 'document-text' },
  { key: 'attendance', label: 'Attendance', icon: 'calendar-outline', iconActive: 'calendar' },
  { key: 'fees', label: 'Fees', icon: 'wallet-outline', iconActive: 'wallet' },
  { key: 'results', label: 'Results', icon: 'trophy-outline', iconActive: 'trophy' },
  { key: 'teachers', label: 'Teachers', icon: 'people-outline', iconActive: 'people' },
  { key: 'notifications', label: 'Alerts', icon: 'notifications-outline', iconActive: 'notifications' },
  { key: 'documents', label: 'Docs', icon: 'documents-outline', iconActive: 'documents' },
  { key: 'profile', label: 'Profile', icon: 'person-outline', iconActive: 'person' },
  { key: 'settings', label: 'Settings', icon: 'settings-outline', iconActive: 'settings' },
];

const PortalContent = ({ navigation }) => {
  const { data, loading: dataLoading, error, fetchStudentData, refresh } = useStudentData();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const insets = useSafeAreaInsets();

  // Fetch student data on mount
  useEffect(() => {
    if (user) {
      const studentId = user.student?.studentId || null;
      fetchStudentData(studentId);
    }
  }, [user]);

  const handleLogout = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
  };

  const handleRefresh = () => {
    const studentId = user?.student?.studentId || null;
    refresh(studentId);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'academics': return <AcademicsScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'timetable': return <TimetableScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'exams': return <ExamsScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'attendance': return <AttendanceScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'fees': return <FeesScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'results': return <ResultsScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'teachers': return <TeachersScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'notifications': return <NotificationsScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'documents': return <DocumentsScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'profile': return <ProfileScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
      case 'settings': return <SettingsScreen onLogout={handleLogout} />;
      default: return <DashboardScreen data={data} loading={dataLoading} onRefresh={handleRefresh} />;
    }
  };

  const activeLabel = TABS.find(t => t.key === activeTab)?.label || 'Dashboard';

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: (insets.top || 0) + SPACING.sm }]}>
        <TouchableOpacity style={styles.headerBack} onPress={() => {
          if (navigation.canGoBack()) navigation.goBack();
          else navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
        }}>
          <Ionicons name="arrow-back" size={22} color={COLORS.textDark} />
        </TouchableOpacity>
        <View style={styles.headerLogoRow}>
          <View style={styles.headerLogoBadge}>
            <Ionicons name="school" size={16} color={COLORS.white} />
          </View>
          <Text style={styles.headerTitle}>{activeLabel}</Text>
        </View>
        <View style={{ width: 38 }} />
      </View>

      <View style={styles.tabBarWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabBar}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(tab.key)}
                activeOpacity={0.7}
              >
                <Ionicons name={isActive ? tab.iconActive : tab.icon} size={18} color={isActive ? COLORS.white : COLORS.textMid} />
                <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.content}>{renderContent()}</View>
    </View>
  );
};

const StudentPortalScreen = ({ navigation }) => {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      navigation.replace('Login');
    }
  }, [user, loading, navigation]);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.backgroundLight }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!user) return null;

  return (
    <StudentDataProvider>
      <PortalContent navigation={navigation} />
    </StudentDataProvider>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderBottomWidth: 1, borderBottomColor: `${COLORS.primary}18`,
    ...SHADOWS.nav,
  },
  headerBack: { width: 38, height: 38, borderRadius: RADIUS.full, alignItems: 'center', justifyContent: 'center' },
  headerLogoRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  headerLogoBadge: { width: 28, height: 28, borderRadius: RADIUS.sm, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textDark },
  tabBarWrap: { backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  tabBar: { paddingHorizontal: SPACING.sm, paddingVertical: SPACING.sm, gap: SPACING.xs },
  tab: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, borderRadius: RADIUS.full, backgroundColor: COLORS.backgroundLight },
  tabActive: { backgroundColor: COLORS.primary },
  tabLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textMid },
  tabLabelActive: { color: COLORS.white },
  content: { flex: 1 },
});

export default StudentPortalScreen;
