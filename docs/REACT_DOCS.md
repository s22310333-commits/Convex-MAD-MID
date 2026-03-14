# ⚛️ Dokumentasi React & UI Components

Aplikasi SiS Unklab menggunakan **React Native** dengan pendekatan fungsional (Functional Components) dan React Hooks.

## 1. Pengurusan State (State Management)
Aplikasi ini menggunakan kombinasi *Local State* dan *Global/Server State*:
* **Local State (`useState`):** Digunakan untuk menguruskan interaksi UI seperti membuka/menutup *accordion* pada halaman LMS, atau menaip input pada halaman Login.
* **Server State (`useQuery` / `useMutation` dari Convex):** Digunakan untuk mengambil data jadual, profil pengguna, dan bil pembayaran secara *real-time* terus dari backend.

## 2. Komponen Boleh Guna Semula (Reusable Components)
Semua komponen antaramuka diletakkan di dalam direktori `components/ui/`.

### `SummaryCard.tsx`
Komponen untuk memaparkan statistik ringkas pada halaman utama (Home).
* **Props:**
  * `title` (string): Tajuk statistik (cth: "Attendance").
  * `value` (string | number): Nilai yang dipaparkan (cth: "92%").
  * `icon` (string): Nama ikon dari Ionicons.
* **Penggunaan:** `<SummaryCard title="GPA" value="3.50" icon="school" />`

### `CourseCard.tsx` / `ScheduleItem.tsx`
Komponen berbentuk kad untuk memaparkan maklumat mata pelajaran.
* **Props:**
  * `courseName` (string): Nama mata pelajaran.
  * `courseCode` (string): Kod subjek (cth: "CS201").
  * `time` (string): Waktu kelas bermula dan tamat.
  * `room` (string): Lokasi dewan kuliah.
  * `lecturer` (string): Nama pensyarah.
  * `status` (opsional): Untuk halaman kehadiran (Present/Pending).

### `StatusBadge.tsx`
Komponen visual untuk melabel status.
* **Props:**
  * `type` (enum: 'success', 'warning', 'danger', 'info'): Menentukan warna lencana (Hijau untuk *Paid/Present*, Kuning untuk *Pending*, Merah untuk *Absent*).
  * `text` (string): Teks label.

## 3. Navigasi & Penghalaan (Routing)
Menggunakan **Expo Router v6**. Parameter dihantar antara halaman menggunakan fungsi `router.push()`. Contohnya, apabila pengguna menekan satu mata pelajaran, ID mata pelajaran tersebut dihantar ke halaman butiran.

//yuds