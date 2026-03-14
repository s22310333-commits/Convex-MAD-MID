import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useRouter } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator
} from 'react-native';
import ActionCard from '../../components/ui/ActionCard';
import SummaryCard from '../../components/ui/SummaryCard';
import { BorderRadius, Colors, Shadows, Spacing } from '../../constants/theme';

const quickActions = [
  { icon: 'finger-print' as const, label: 'Absen', route: '/attendance', color: '#7C3AED' },
  { icon: 'calendar' as const, label: 'Class Schedule', route: '/(tabs)/schedule', color: '#2563EB' },
  { icon: 'laptop' as const, label: 'LMS', route: '/lms', color: '#0891B2' },
  { icon: 'card' as const, label: 'Tuition Payment', route: '/(tabs)/payments', color: '#059669' },
  { icon: 'document-text' as const, label: 'Pre Registration', route: '/pre-registration', color: '#D97706' },
  { icon: 'id-card' as const, label: 'Digital ID Card', route: '/digital-id', color: '#DC2626' },
  { icon: 'notifications' as const, label: 'Notifications', route: '/notifications', color: '#7C3AED' },
];

// Fungsi untuk memberi warna acak yang cantik pada pinggiran card jadwal
const getAccentColor = (index: number) => {
  const colors = ['#2563EB', '#7C3AED', '#059669', '#D97706', '#DC2626'];
  return colors[index % colors.length];
};

export default function DashboardScreen() {
  const router = useRouter();
  
  // 1. Tarik data jadwal dari Convex Database
  const mySchedules = useQuery(api.schedules.get);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.primary, Colors.primaryLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Hello, Vallerian 👋</Text>
              <Text style={styles.semester}>Spring Semester 2025/2026</Text>
            </View>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => router.push('/notifications')}
            >
              <Ionicons name="notifications-outline" size={22} color={Colors.white} />
              <View style={styles.notifBadge} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <SummaryCard icon="today" title="Today's Classes" value={mySchedules?.length ? mySchedules.length.toString() : "0"} color="#2563EB" />
          <SummaryCard icon="checkmark-circle" title="Attendance" value="92%" color="#059669" />
          <SummaryCard icon="document" title="Assignments" value="3" color="#D97706" />
          <SummaryCard icon="wallet" title="Tuition" value="Paid" color="#22C55E" />
        </View>

        {/* Today's Schedule Preview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/schedule')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* 2. Looping data dari database untuk membuat Card Jadwal */}
          {mySchedules === undefined ? (
             // Jika data belum selesai di-load, tampilkan animasi loading
            <ActivityIndicator size="large" color={Colors.primary} style={{ marginVertical: 20 }} />
          ) : mySchedules.length === 0 ? (
            // Jika data kosong
            <Text style={{ textAlign: 'center', color: Colors.textTertiary, marginVertical: 20 }}>No classes today!</Text>
          ) : (
            // Jika data ada, render masing-masing card
            mySchedules.slice(0, 3).map((schedule, index) => ( // Hanya tampilkan max 3 jadwal di Home
              <View key={schedule._id} style={styles.scheduleCard}>
                <View style={[styles.scheduleAccent, { backgroundColor: getAccentColor(index) }]} />
                <View style={styles.scheduleContent}>
                  <Text style={styles.scheduleTime}>{schedule.startTime} – {schedule.endTime}</Text>
                  <Text style={styles.scheduleCourse}>{schedule.courseName}</Text>
                  <View style={styles.scheduleInfoRow}>
                    <Ionicons name="location-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.scheduleInfo}>{schedule.room}</Text>
                    <Ionicons name="person-outline" size={14} color={Colors.textTertiary} style={{ marginLeft: 12 }} />
                    <Text style={styles.scheduleInfo}>{schedule.lecturer}</Text>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <ActionCard
                key={index}
                icon={action.icon}
                label={action.label}
                color={action.color}
                onPress={() => router.push(action.route as any)}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 36,
    paddingHorizontal: Spacing.xxl,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  semester: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.danger,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  summaryRow: {
    flexDirection: 'row',
    marginTop: -20,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  section: {
    paddingHorizontal: Spacing.xxl,
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primaryLight,
    marginBottom: Spacing.md,
  },
  scheduleCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: Spacing.md,
    ...Shadows.card,
  },
  scheduleAccent: {
    width: 5,
  },
  scheduleContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  scheduleTime: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryLight,
    marginBottom: 4,
  },
  scheduleCourse: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  scheduleInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scheduleInfo: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginLeft: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

//yudi