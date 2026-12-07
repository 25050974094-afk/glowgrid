# GlowGrid

**Sistem pelaporan dan penugasan perbaikan penerangan jalan umum (PJU) berbasis web**

Proyek akhir mata kuliah Struktur Data · S1 Pendidikan Teknologi Informasi, Universitas Negeri Surabaya

| Anggota | |
|---|---|
| Bhamana Artantyo | 25050974082 |
| Muhammad Faishal Hidayat | 25050974075 |
| M. Irsya Hadirrosyid | 25050974094 |

🌐 **Web:** https://25050974094-afk.github.io/glowgrid/
🎬 **Video demo:** https://youtu.be/WPK7jyrCNOI?si=Uxs5EeSVX2AihT5C

---

## 1. Masalah

Lampu jalan yang mati masih banyak dilaporkan secara manual, misalnya lewat pesan, telepon, atau datang langsung. Akibatnya:

- laporan tercecer dan sulit dicatat di satu tempat;
- warga tidak tahu apakah laporannya sudah ditangani;
- petugas sulit menentukan laporan mana yang harus diperbaiki lebih dulu;
- teknisi tidak punya urutan kunjungan yang efisien.

## 2. Tujuan

Membangun sistem web yang menghubungkan **warga**, **admin**, dan **teknisi** dalam satu alur, sehingga laporan:

1. tercatat lengkap dengan foto dan titik lokasi;
2. diurutkan berdasarkan prioritas, tanpa membiarkan laporan ringan tertahan selamanya;
3. ditugaskan ke teknisi dengan urutan rute yang masuk akal;
4. dapat dipantau statusnya oleh warga sampai selesai.

## 3. Solusi

| Peran | Fitur utama |
|---|---|
| **Warga** | Membuat laporan (kategori, prioritas, deskripsi, foto); memilih lokasi lewat GPS, klik peta, cari alamat, atau koordinat; memantau riwayat status laporan |
| **Admin** | Dasbor ringkasan; **antrean prioritas**; menugaskan, menolak, atau mengembalikan laporan; tombol **Urungkan**; peta sebaran laporan dan rute teknisi; **pohon wilayah**; mode penugasan otomatis; menu **Lab Struktur Data** |
| **Teknisi** | Mengatur status kerja (Ready / Fokus / Istirahat / Off); daftar tugas berurutan sesuai **rute rekomendasi**; navigasi ke lokasi; menyelesaikan tugas dengan foto bukti |
| **Sistem** | Menilai urgensi laporan dengan AI (Groq) dan skor kata kunci sebagai cadangan; penugasan otomatis ke teknisi yang siap; mencatat setiap perubahan status |

**Alur status laporan:** Menunggu Verifikasi → Ditugaskan → Menuju Lokasi → Selesai (atau Ditolak)

**Teknologi**

- Frontend: HTML, CSS, JavaScript (ES Modules), tanpa framework
- Peta: [Leaflet](https://leafletjs.com/)
- Backend: [Supabase](https://supabase.com/) (PostgreSQL, Auth, Storage, Row Level Security, Edge Function)
- AI penilai urgensi: Groq, dipanggil dari Edge Function `analyze-report`
- Hosting: GitHub Pages (folder `docs/`)

## 4. Cara menjalankan aplikasi

### a. Langsung dari web (paling mudah)

Buka https://25050974094-afk.github.io/glowgrid/ lalu masuk dengan salah satu akun demo:

| Peran | Email | Kata sandi |
|---|---|---|
| Warga | `warga@glowgrid.demo` | `Warga123!` |
| Admin | `admin@glowgrid.demo` | `Admin123!` |
| Teknisi | `teknisi@glowgrid.demo` | `Teknisi123!` |

Teknisi lain: `dinda@glowgrid.demo` dan `raka@glowgrid.demo` (kata sandi sama). Warga juga bisa mendaftar akun baru dari halaman Daftar.

Untuk melihat alur lengkap: buat laporan sebagai **warga** → tugaskan sebagai **admin** → buka akun **teknisi**, mulai perjalanan, lalu selesaikan dengan foto bukti → cek kembali riwayat di akun warga.

### b. Menjalankan di komputer sendiri

Web ini hanya berupa file statis, tetapi memakai ES Modules sehingga harus dibuka lewat server lokal (tidak bisa klik dua kali file HTML).

```bash
git clone https://github.com/25050974094-afk/glowgrid.git
cd glowgrid
```

Lalu pilih salah satu:

- **VS Code:** pasang ekstensi *Live Server*, klik kanan `docs/index.html` → *Open with Live Server*.
- **Python:** `python -m http.server 8000 --directory docs`, lalu buka http://localhost:8000

Aplikasi sudah terhubung ke project Supabase yang sama dengan versi online. Untuk memasang backend sendiri dari awal, ikuti [SETUP-SUPABASE.md](SETUP-SUPABASE.md).

### c. Menjalankan pengujian struktur data

Butuh [Node.js](https://nodejs.org/) versi 18 atau lebih baru:

```bash
node docs/js/structures.test.js
```

Hasilnya menampilkan 29 pengujian unit dan tabel perbandingan kecepatan. Pengujian yang sama juga bisa dijalankan dari menu **Lab Struktur Data** di halaman admin.

### Struktur folder

```
docs/                     ← website (GitHub Pages)
  index.html, register.html, warga.html, admin.html, teknisi.html
  styles.css
  js/structures.js        ← SEMUA struktur data
  js/structures.test.js   ← pengujian unit + benchmark
  js/lab.js, lab-concepts.js ← menu Lab Struktur Data (simulasi & visualisasi)
  js/admin-page.js, teknisi-page.js, warga-page.js ← logika tiap halaman
  js/data-service.js, auth-service.js, supabase-*.js ← akses Supabase
supabase/
  schema.sql, seed.sql, tahap1–3*.sql ← tabel, RLS, akun demo, penugasan otomatis
  functions/analyze-report ← Edge Function penilai urgensi (Groq)
```

## 5. Penjelasan struktur data

Semua struktur data ditulis sendiri (tanpa library) di [`docs/js/structures.js`](docs/js/structures.js) dan **dipakai langsung oleh fitur aplikasi**, bukan hanya contoh.

| Struktur data | Dipakai untuk | Letak pemakaian | Operasi utama |
|---|---|---|---|
| **Stack** (LIFO) | Riwayat keputusan admin dan tombol **Urungkan** (maks. 20 aksi) | `admin-page.js` → `rememberAction()`, `undoLast()` | push / pop O(1) |
| **Queue** (FIFO, berbasis linked list) | Penelusuran BFS pada graf dan penelusuran tree per tingkat | `structures.js` → `bfs()`, `levelOrder()` | enqueue / dequeue O(1) |
| **Priority Queue** (binary max-heap) | **Antrean laporan** admin; juga dipakai di dalam Dijkstra | `admin-page.js` → `waiting()` | enqueue / dequeue O(log n) |
| **Linked List** | **Urutan rute tugas teknisi** (sisip terurut) | `teknisi-page.js` → `orderTasks()` → `buildRouteList()` | append / prepend O(1), insertSorted O(n) |
| **Tree** | **Pohon wilayah**: Kota → Kecamatan → Kelurahan → Kategori → Laporan, dipakai untuk rekap dan filter | `admin-page.js` → `renderRegionTree()` | insert, count, find, traversal |
| **Rekursif** | Mengolah tree (`insertPath`, `count`, `findPath`, `remove`, `preorder`, `postorder`, `leaves`) dan DFS graf | `structures.js` | — |
| **Graph** (berbobot, adjacency list) + **Dijkstra** | Peta jalan antarkelurahan di Kecamatan Pakal; jarak terpendek dari depot ke tiap kelurahan | `teknisi-page.js` → rute rekomendasi | Dijkstra O((V + E) log V) |

### Detail singkat

**Stack: tombol Urungkan.** Setiap admin menugaskan, menolak, atau mengembalikan laporan, aksi tersebut di-*push*. Tombol Urungkan melakukan *pop* sehingga yang dibatalkan selalu aksi terakhir. Sebelum dibatalkan, sistem mengecek status laporan agar tidak menimpa perubahan dari pengguna lain. Riwayat disimpan di `sessionStorage` agar tidak hilang saat halaman dimuat ulang.

**Priority Queue: antrean laporan.** Prioritas setiap laporan dihitung dengan rumus

```
P = U + min(10 × t, 40)
```

dengan **U** = skor urgensi (0–100) dan **t** = lama menunggu dalam jam. Faktor *aging* ini menambah 10 poin per jam (maks. 40), sehingga laporan ringan yang lama menunggu tetap naik ke depan. Jika prioritas sama, laporan yang masuk lebih dulu dilayani lebih dulu (FIFO, memakai nomor urut `seq`).

Contoh: laporan berurgensi 30 yang sudah menunggu 4 jam → P = 30 + 40 = 70, sehingga mendahului laporan baru berurgensi 65.

**Linked List + Graph: rute teknisi.** Dijkstra dihitung dari *Depot Pakal*:

| Tujuan | Jarak | Rute |
|---|---|---|
| Pakal | 0,9 km | Depot → Pakal |
| Babat Jerawat | 1,1 km | Depot → Babat Jerawat |
| Benowo | 2,7 km | Depot → Pakal → Benowo |
| Sumber Rejo | 3,9 km | Depot → Pakal → Sumber Rejo |

Setiap tugas lalu disisipkan ke Linked List dengan aturan: **urgensi tertinggi dulu, jika sama maka jarak terdekat dulu**. Bobot jarak masih berupa perkiraan.

**Tree + Rekursif: pohon wilayah.** Laporan disusun bertingkat. Jumlah laporan setiap simpul dihitung secara rekursif (`count`). Saat admin mengklik satu wilayah, `findPath` mencari simpulnya dan `leaves` mengambil semua laporan di bawahnya untuk menyaring tabel.

### Hasil pengujian

- **Pengujian unit:** 29 dari 29 lolos (Stack 4, Queue 2, Priority Queue 4, Linked List 4, Tree 4, Rekursif 5, Graph 6).
- **Perbandingan kecepatan** (median 7 kali pengukuran, Node.js 22):

| Skenario | Struktur dipilih | Alternatif | Hasil |
|---|---|---|---|
| 3.000 laporan masuk lalu diproses | Priority Queue (heap) 2,23 ms | Array diurutkan ulang 71,23 ms | 32× lebih cepat |
| 20.000 enqueue + dequeue | Queue (linked list) 0,25 ms | Array push + shift 34,70 ms | 138× lebih cepat |
| 20.000 sisip di awal | Linked List prepend 0,19 ms | Array unshift 34,16 ms | 178× lebih cepat |
| 20.000 push + pop | Stack (ujung akhir array) 0,31 ms | Ujung depan array 68,10 ms | 222× lebih cepat |
| Rekap 5.000 laporan per wilayah | Tree + count rekursif 0,20 ms | filter array 0,86 ms | 4× lebih cepat |

Angka bisa sedikit berbeda di setiap komputer, tetapi urutan hasilnya tetap sama.

### Lab Struktur Data

Di halaman admin terdapat menu **Lab Struktur Data** yang berisi materi, simulasi interaktif, visualisasi, dan potongan kode asli untuk Stack, Queue, Linked List, Rekursif, Tree, dan Graph, mengikuti urutan materi perkuliahan. Menu ini dapat dipakai untuk menjelaskan cara kerja setiap struktur data saat demo.
