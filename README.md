# Mini Task Manager - Frontend (React + Vite + TypeScript)

Repositori ini berisi kode sumber untuk bagian **Frontend** dari aplikasi _Mini Task Manager_. Aplikasi ini dibangun menggunakan **React**, **Vite**, **TypeScript**, dan **Tailwind CSS**, serta menerapkan sistem komponen modular untuk mempermudah pemeliharaan kode (_maintainability_).

## ✨ Fitur Utama (Sisi Frontend)

- **Komponen Modular & Reusable:** Pemisahan fungsionalitas ke dalam komponen spesifik (`TaskForm`, `TaskItem`, `ActorModal`, `LogModal`).
- **Validasi State Machine Ketat:** Tampilan antarmuka mengunci transisi status sekuensial ($to\_do \rightarrow pending \rightarrow in\_progress \rightarrow done$).
- **Modal Input Actor Kustom:** Memaksa pengguna memasukkan identitas penanggung jawab sebelum status tugas bergeser demi akurasi _Audit Log_.
- **Timeline Audit Log Interaktif:** Menampilkan riwayat perubahan status secara kronologis dengan animasi modal yang estetik.
- **Bebas Peringatan Linter (Zero Warnings):** Kode 100% patuh terhadap aturan ketat TypeScript dan ESLint modern (`unknown` error type guarding & anti-_memory leak effects_).

---

## 🚀 Panduan Memulai (_Getting Started_)

Ikuti langkah-langkah di bawah ini untuk menduplikasi, memasang dependensi, dan menjalankan aplikasi di lingkungan lokal Anda.

### 1. Prasyarat (_Prerequisites_)

Pastikan Anda sudah memasang perkakas berikut di komputer Anda:

- [Node.js](https://nodejs.org/) (Direkomendasikan versi LTS / Node 18+)
- [npm](https://www.npmjs.com/) (Biasanya otomatis ikut terpasang bersama Node.js)

### 2. Kloning Repositori (_Clone_)

Buka terminal/command prompt Anda, lalu jalankan perintah berikut:

```bash
git clone <URL_REPOSITORI_FRONTEND_ANDA>
cd <NAMA_FOLDER_FRONTEND_ANDA>
```

### 3. Pasang Dependensi (Install)

Pasang seluruh pustaka (*packages*) yang dibutuhkan oleh proyek ini dengan menjalankan perintah berikut:

```bash
npm install
```

---

### 4. Konfigurasi Lingkungan (Environment Variables)

Aplikasi ini menggunakan variabel lingkungan untuk mendeteksi alamat API Backend secara dinamis.

Buat file baru bernama `.env` pada root project (sejajar dengan `package.json`), kemudian tambahkan konfigurasi berikut:

```env
# URL Base API yang mengarah ke server Backend Express
VITE_API_BASE_URL=http://localhost:5000/api
```

> Pastikan URL tersebut sesuai dengan alamat backend yang sedang berjalan.

---

### 5. Menjalankan Aplikasi (Run)

Pastikan aplikasi Backend telah berjalan terlebih dahulu pada port `5000`.

Kemudian jalankan server pengembangan Frontend menggunakan perintah:

```bash
npm run dev
```

Jika berhasil, terminal akan menampilkan alamat lokal aplikasi. Secara default aplikasi dapat diakses melalui:

```text
http://localhost:5173
```

---

## 🛠️ Arsitektur & Struktur Proyek

Struktur folder dirancang menggunakan pendekatan berbasis fitur dan komponen modular untuk menjaga keterbacaan kode, kemudahan pengujian, serta skalabilitas aplikasi.

```text
src/
├── components/
│   ├── ActorModal.tsx     # Modal input identitas penanggung jawab
│   ├── LogModal.tsx       # Modal visualisasi Audit Log timeline
│   ├── TaskForm.tsx       # Form pembuatan task baru
│   └── TaskItem.tsx       # Kartu task & kontrol perubahan status
├── types/
│   └── index.ts           # Definisi tipe data TypeScript
├── utils/
│   └── api.ts             # Konfigurasi Axios dan HTTP Client
├── App.tsx                # State management utama aplikasi
└── main.tsx               # Entry point React ke DOM
```

### Penjelasan Struktur

| Folder/File      | Fungsi                                                                              |
| ---------------- | ----------------------------------------------------------------------------------- |
| `components/`    | Menyimpan seluruh komponen UI yang dapat digunakan kembali (*reusable components*). |
| `ActorModal.tsx` | Modal untuk memasukkan identitas pengguna sebelum perubahan status task dilakukan.  |
| `LogModal.tsx`   | Menampilkan riwayat Audit Log dalam bentuk timeline kronologis.                     |
| `TaskForm.tsx`   | Form untuk membuat task baru.                                                       |
| `TaskItem.tsx`   | Komponen kartu task yang berisi informasi task dan aksi perubahan status.           |
| `types/index.ts` | Berisi kontrak tipe data seperti `Task`, `AuditLog`, dan `TaskStatus`.              |
| `utils/api.ts`   | Konfigurasi instance Axios yang terhubung ke Backend API.                           |
| `App.tsx`        | Komponen utama yang mengatur state, fetching data, dan komunikasi antar komponen.   |
| `main.tsx`       | Titik masuk aplikasi React yang melakukan mounting ke DOM.                          |

---

## 📦 Build untuk Production

Untuk menghasilkan versi produksi yang telah dioptimasi:

```bash
npm run build
```

Hasil build akan tersimpan pada folder:

```text
dist/
```

Untuk melakukan preview hasil build secara lokal:

```bash
npm run preview
```
