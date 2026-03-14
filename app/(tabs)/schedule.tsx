import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { useQuery } from "convex/react"; // Import Convex
import { api } from "../../convex/_generated/api"; // Import API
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
import { BorderRadius, Colors, Shadows, Spacing } from '../../constants/theme';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function ScheduleScreen() {
  const [selectedDay, setSelectedDay] = useState('Monday');

  // --- AMBIL DATA DARI CONVEX ---
  const allSchedules = useQuery(api.schedules.get);
  
  // Filter data berdasarkan hari, jika data belum ada kasi array kosong
  const classes = allSchedules?.filter(cls => cls.day === selectedDay) || [];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Class Schedule</Text>
        <Text style={styles.headerSubtitle}>Spring Semester 2025/2026</Text>
      </View>

      {/* Day Selector - Desain asli kamu */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dayRow}
      >
        {days.map((day) => (
          <TouchableOpacity
            key={day}
            style={[styles.dayPill, selectedDay === day && styles.dayPillActive]}
            onPress={() => setSelectedDay(day)}
          >
            <Text style={[styles.dayText, selectedDay === day && styles.dayTextActive]}>
              {day.slice(0, 3)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Classes - Desain asli kamu */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <Text style={styles.dayLabel}>{selectedDay}</Text>
        
        {allSchedules === undefined ? (
          <ActivityIndicator color={Colors.primary} style={{ marginTop: 20 }} />
        ) : classes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.emptyText}>No classes this day</Text>
          </View>
        ) : (
          classes.map((cls, idx) => (
            <View key={cls._id} style={styles.classCard}>
              {/* Warna aksen biru sesuai desain original kamu */}
              <View style={[styles.accent, { backgroundColor: '#2563EB' }]} />
              <View style={styles.classContent}>
                <View style={styles.timeRow}>
                  <Ionicons name="time-outline" size={14} color={'#2563EB'} />
                  <Text style={[styles.timeText, { color: '#2563EB' }]}>
                    {cls.startTime} – {cls.endTime}
                  </Text>
                </View>
                <Text style={styles.courseTitle}>{cls.courseName}</Text>
                <Text style={styles.courseCode}>{cls.courseCode}</Text>
                <View style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <Ionicons name="location-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.detailText}>{cls.room}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="person-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.detailText}>{cls.lecturer}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// STYLES 100% SAMA DENGAN CODINGAN ASLI KAMU
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerBar: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.white,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  dayRow: {
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.white,
    gap: Spacing.sm,
  },
  dayPill: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.inputBg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  dayTextActive: {
    color: Colors.white,
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
  },
  dayLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  classCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: Spacing.md,
    ...Shadows.card,
  },
  accent: {
    width: 5,
  },
  classContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  courseCode: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textTertiary,
    marginTop: Spacing.md,
  },
});

//yudi