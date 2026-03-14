# 🗄️ Dokumentasi Convex (Backend & Database)

Aplikasi ini menggunakan **Convex** sebagai *Backend-as-a-Service* (BaaS) untuk pengurusan pangkalan data, fungsi API, dan penyegerakan masa nyata (*real-time sync*).

## 1. Skema Pangkalan Data (`convex/schema.ts`)
Pangkalan data direka untuk menyokong keperluan akademik pelajar. Berikut adalah koleksi (collections) utama:

* **`users` (Pelajar):**
  * `studentId` (string) - Unik, cth: "105012310074".
  * `name` (string) - Nama penuh pelajar.
  * `faculty` & `major` (string) - Fakulti dan jurusan.
  * `gpa` (number) - Purata Nilai Gred (IPK).

* **`classes` (Jadual Kelas):**
  * `courseCode` (string) - Kod kelas.
  * `courseName` (string) - Nama subjek (cth: "Data Structures & Algorithms").
  * `day` (string) - Hari kuliah.
  * `startTime` & `endTime` (string) - Waktu kuliah.
  * `room` (string) - Bilik darjah.

* **`payments` (Pembayaran UKT):**
  * `studentId` (id) - Merujuk kepada pengguna.
  * `semester` (string) - Cth: "Semester 6".
  * `amount` (number) - Jumlah yuran.
  * `status` (string) - "Paid" atau "Unpaid".

## 2. Fungsi API (Queries & Mutations)
Fungsi-fungsi ini dipanggil dari aplikasi React Native menggunakan *hooks* Convex.

### Queries (Mengambil Data)
* **`getUserProfile`:** Mengambil data peribadi pelajar berdasarkan ID.
  * *Input:* `{ studentId: string }`
  * *Output:* Objek profil pelajar penuh.
* **`getTodaySchedule`:** Mengambil senarai kelas untuk hari ini.
  * *Input:* `{ studentId: string, day: string }`
  * *Output:* Tatasusunan (*array*) jadual kelas.
* **`getPaymentHistory`:** Mengambil rekod pembayaran semester lepas.

### Mutations (Mengubah/Menambah Data)
* **`markAttendance`:** Mencatatkan kehadiran pelajar dalam kelas.
  * *Input:* `{ studentId: string, classId: string, status: 'Present' | 'Late' }`
  * *Kesan:* Mengemaskini rekod kehadiran dalam pangkalan data.
* **`registerCourse`:** Menambah kelas untuk semester hadapan (halaman Pre-Registration).

//yuds