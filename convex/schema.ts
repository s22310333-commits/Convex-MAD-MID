import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Tabel untuk menyimpan data profil mahasiswa
  users: defineTable({
    studentId: v.string(), // NIM, contoh: "105012310074"
    name: v.string(),
    faculty: v.string(),
    major: v.string(),
    gpa: v.number(),
    credits: v.number(),
    semester: v.number(),
  }).index("by_studentId", ["studentId"]),

  // Tabel untuk jadwal mata kuliah (Class Schedule)
  schedules: defineTable({
    courseName: v.string(), // contoh: "Data Structures & Algorithms"
    courseCode: v.string(), // contoh: "CS201"
    day: v.string(),        // contoh: "Monday"
    startTime: v.string(),  // contoh: "08:00"
    endTime: v.string(),    // contoh: "09:40"
    room: v.string(),       // contoh: "GK2-119"
    lecturer: v.string(),   // contoh: "Raissa Camilla"
  }),

  // Tabel untuk riwayat absensi (Attendance)
  attendance: defineTable({
    userId: v.id("users"),           // Relasi ke tabel users
    scheduleId: v.id("schedules"),   // Relasi ke tabel schedules
    date: v.string(),                // Tanggal kelas berlangsung
    status: v.string(),              // "Present", "Late", "Absent", atau "Pending"
  }).index("by_user", ["userId"]),

  // Tabel untuk riwayat pembayaran (Tuition Payment)
  payments: defineTable({
    userId: v.id("users"),
    semesterName: v.string(),        // contoh: "Semester 6 - Tuition Fee"
    amount: v.number(),              // contoh: 12500000
    dueDate: v.string(),             // Tanggal jatuh tempo
    status: v.string(),              // "Paid" atau "Unpaid"
  }).index("by_user", ["userId"]),

  // Tabel untuk notifikasi
  notifications: defineTable({
    userId: v.id("users"),
    title: v.string(),
    message: v.string(),
    timeAgo: v.string(),             // contoh: "2 hours ago"
    type: v.string(),                // "assignment", "payment", "schedule", dll untuk icon
  }).index("by_user", ["userId"]),
});

//yudi