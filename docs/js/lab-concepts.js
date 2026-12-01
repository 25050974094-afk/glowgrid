// =====================================================================
// GlowGrid · Materi Lab Struktur Data
// Satu kerangka untuk setiap materi (urutan sesuai mata kuliah):
//   1 Konsep → 2 Penerapan di GlowGrid → 3 Simulasi & kode → 4 Analisis
// =====================================================================

export const ORDER = ["overview", "stack", "queue", "linked", "recursion", "tree", "graph", "db", "tests"];

export const CONCEPT = {
  stack: {
    no: "01", title: "Stack", principle: "LIFO · Last In, First Out", color: "#4f7fe0",
    tagline: "Tumpukan: yang terakhir masuk adalah yang pertama keluar.",
    definition: [
      "Stack adalah struktur data <b>linear</b> yang menambah dan mengambil elemen hanya dari <b>satu ujung</b>, yaitu puncak (<i>top</i>).",
      "Prinsipnya <b>LIFO</b>: elemen yang terakhir dimasukkan adalah yang pertama dikeluarkan, seperti tumpukan piring."
    ],
    terms: [["Top", "elemen paling atas; satu-satunya yang bisa diakses"], ["push(x)", "menambah elemen ke puncak"], ["pop()", "mengambil elemen puncak"],
      ["peek()", "melihat puncak tanpa mengambil"], ["isEmpty()", "stack kosong; pop saat kosong = <i>underflow</i>"], ["isFull()", "stack penuh; GlowGrid membatasi 20 aksi"]],
    illustration: "stack",
    usage: {
      title: "Tombol Urungkan pada keputusan admin",
      steps: [
        ["Admin mengambil keputusan", "Di menu <b>Antrean</b>, admin menugaskan, menolak, atau mengembalikan laporan."],
        ["push(aksi)", "Sebelum status berubah, kondisi lama laporan disimpan ke puncak stack."],
        ["peek()", "Bar <b>Urungkan</b> di bawah layar selalu menampilkan aksi teratas."],
        ["pop() → pulihkan", "Klik Urungkan: aksi teratas diambil, status laporan dikembalikan (dicek dulu agar aman)."]
      ],
      refs: [["admin-page.js", "rememberAction()", "push"], ["admin-page.js", "renderUndo()", "peek"], ["admin-page.js", "undoLast()", "pop"], ["structures.js", "class Stack", "implementasi"]],
      view: "antrean", viewLabel: "Buka menu Antrean"
    },
    analysis: {
      ops: [["push(x)", "O(1)", "taruh di puncak"], ["pop()", "O(1)", "ambil dari puncak"], ["peek()", "O(1)", "lihat puncak"], ["isEmpty()", "O(1)", "cegah underflow"], ["cari elemen", "O(n)", "harus membongkar dari atas"]],
      space: "O(n), n ≤ 20 aksi",
      pros: ["Semua operasi utama O(1)", "Urutan undo otomatis benar (terakhir dulu)", "Sederhana dan hemat memori"],
      cons: ["Hanya puncak yang bisa diakses langsung", "Riwayat terbatas 20 aksi dan hanya di tab itu", "Tidak bisa mengurungkan bila laporan sudah diubah pihak lain"],
      alternatives: [["Queue", "akan membatalkan aksi yang paling lama, bukan yang terakhir"], ["Array + cari indeks", "perlu mencari aksi terakhir dan mudah salah urutan"]],
      conclusion: "Kebutuhan undo selalu \"batalkan yang terakhir\", dan itu persis sifat LIFO. Stack memberi jawaban langsung tanpa pencarian."
    }
  },
  queue: {
    no: "02", title: "Queue", principle: "FIFO · First In, First Out", color: "#c98a2e",
    tagline: "Antrean: yang datang lebih dulu dilayani lebih dulu, kecuali yang lebih mendesak.",
    definition: [
      "Queue adalah struktur data <b>linear</b> dengan dua ujung: elemen masuk dari <b>belakang</b> (<i>rear</i>) dan keluar dari <b>depan</b> (<i>front</i>). Prinsipnya <b>FIFO</b>.",
      "<b>Priority Queue</b> adalah variasi queue: elemen keluar berdasarkan prioritas tertinggi. Bila prioritasnya sama, urutan kedatangan (FIFO) tetap dipakai. GlowGrid menyimpannya sebagai <b>binary heap</b>."
    ],
    terms: [["Front", "ujung depan, elemen berikutnya yang keluar"], ["Rear", "ujung belakang, tempat elemen baru masuk"], ["enqueue(x)", "memasukkan elemen"], ["dequeue()", "mengeluarkan elemen terdepan"],
      ["Priority Queue", "keluar sesuai prioritas, bukan hanya waktu datang"], ["Binary heap", "pohon biner lengkap dalam array; induk selalu berprioritas ≥ anaknya"]],
    illustration: "queue",
    usage: {
      title: "Antrean verifikasi & penugasan laporan",
      steps: [
        ["Warga mengirim laporan", "AI (Groq) menilai urgensi 0–100 dari isi laporan; bila AI gagal, dipakai skor kata kunci."],
        ["enqueue(laporan, prioritas)", "Prioritas = urgensi + <i>aging</i> 10 poin/jam (maks. +40) agar laporan lama tidak terlantar."],
        ["Urutan antrean", "Menu <b>Antrean</b> menampilkan urutan <code>dequeue</code>: nomor 1 = paling mendesak."],
        ["dequeue() oleh dispatcher", "Tiap menit dispatcher di database mengambil laporan prioritas tertinggi dan menugaskan teknisi yang siap."]
      ],
      refs: [["data-service.js", "queuePriority()", "rumus prioritas"], ["admin-page.js", "waiting()", "antrean admin"], ["structures.js", "class PriorityQueue", "binary heap"], ["tahap1_dispatcher.sql", "ORDER BY queue_priority", "dispatcher"]],
      view: "antrean", viewLabel: "Buka menu Antrean"
    },
    analysis: {
      ops: [["enqueue(x, p)", "O(log n)", "sisip di akhir lalu siftUp"], ["dequeue()", "O(log n)", "ambil akar lalu siftDown"], ["peek()", "O(1)", "akar = prioritas tertinggi"], ["Queue FIFO enqueue/dequeue", "O(1)", "berbasis linked list (dipakai BFS)"]],
      space: "O(n)",
      pros: ["Laporan berbahaya selalu didahulukan", "Aging mencegah laporan ringan terlantar (starvation)", "Tidak perlu mengurutkan ulang semua laporan"],
      cons: ["Isi heap tidak urut penuh; daftar urut perlu O(n log n)", "Mengubah prioritas di tengah perlu membangun ulang", "Lebih rumit daripada array biasa"],
      alternatives: [["Queue FIFO murni", "laporan kabel menjuntai harus menunggu laporan ringan yang datang lebih dulu"], ["Array + sort ulang", "O(n log n) setiap ada laporan masuk"]],
      conclusion: "Layanan pengaduan butuh keadilan (FIFO) sekaligus keselamatan (prioritas). Priority Queue dengan aging memenuhi keduanya."
    }
  },
  linked: {
    no: "03", title: "Linked List", principle: "Simpul + penunjuk next", color: "#3f8fb5",
    tagline: "Rantai simpul yang mudah disisip dan dihapus tanpa menggeser data lain.",
    definition: [
      "Linked List adalah kumpulan <b>simpul</b> (<i>node</i>) yang terhubung lewat <b>penunjuk</b>. Setiap simpul menyimpan data dan penunjuk ke simpul berikutnya (<i>next</i>); simpul terakhir menunjuk <code>null</code>.",
      "Karena elemen tidak harus berurutan di memori, menyisip dan menghapus cukup dengan mengalihkan penunjuk. GlowGrid memakai <b>singly linked list</b> dengan penunjuk <i>head</i> dan <i>tail</i>."
    ],
    terms: [["Node", "satu simpul: data + next"], ["Head", "simpul pertama"], ["Tail", "simpul terakhir (next = null)"], ["Insert", "sisip di awal, akhir, atau posisi terurut"],
      ["Delete", "hapus simpul dengan mengalihkan prev.next"], ["Traversal", "menelusuri dari head sampai null"]],
    illustration: "linked",
    usage: {
      title: "Urutan rute kunjungan teknisi",
      steps: [
        ["Tugas diberikan", "Admin atau dispatcher menugaskan laporan ke seorang teknisi."],
        ["insertSorted(tugas)", "Halaman <b>Teknisi</b> menyisipkan tiap tugas aktif: urgensi tertinggi di depan; bila sama, jarak Dijkstra terdekat dari depot."],
        ["Traversal head → tail", "Daftar \"Rute 1, Rute 2, …\" dan ringkasan rute dibuat dengan menelusuri list."],
        ["Rute diperbarui", "Rute disusun ulang tiap data dimuat; tugas yang sudah selesai tidak lagi masuk list."]
      ],
      refs: [["structures.js", "buildRouteList()", "menyusun rute"], ["teknisi-page.js", "orderTasks()", "dipakai halaman teknisi"], ["structures.js", "class LinkedList", "implementasi"]],
      note: "Lihat hasilnya dengan masuk sebagai akun teknisi."
    },
    analysis: {
      ops: [["prepend / append", "O(1)", "pakai head / tail"], ["insertSorted(x)", "O(n)", "telusuri sampai posisi tepat"], ["remove(id)", "O(n)", "cari lalu alihkan prev.next"], ["find(id) / traversal", "O(n)", "dari head ke tail"], ["akses indeks ke-i", "O(n)", "tidak ada akses acak"]],
      space: "O(n) + satu penunjuk per simpul",
      pros: ["Sisip terurut tanpa menggeser elemen lain", "Ukuran dinamis sesuai jumlah tugas", "Sisip di depan O(1)"],
      cons: ["Tidak ada akses acak (indeks) O(1)", "Memori tambahan untuk penunjuk", "Pencarian tetap linear"],
      alternatives: [["Array", "menyisip di tengah harus menggeser elemen; cocok bila jarang berubah"], ["Sort ulang setiap tugas baru", "mengurutkan semua tugas lagi padahal hanya satu yang bertambah"]],
      conclusion: "Daftar tugas teknisi kecil tetapi sering berubah di tengah. Linked list menjaga urutan rute tetap benar setiap kali tugas disisipkan."
    }
  },
  recursion: {
    no: "04", title: "Rekursif", principle: "Basis + langkah rekursif", color: "#4d61a3",
    tagline: "Fungsi yang memanggil dirinya sendiri untuk masalah yang lebih kecil.",
    definition: [
      "Rekursi adalah teknik ketika sebuah fungsi <b>memanggil dirinya sendiri</b> untuk menyelesaikan bagian masalah yang lebih kecil.",
      "Setiap fungsi rekursif wajib punya <b>kasus basis</b> (kapan berhenti) dan <b>langkah rekursif</b> (memanggil diri dengan masalah lebih kecil). Panggilan yang belum selesai disimpan di <b>call stack</b>, jadi rekursi sebenarnya memakai Stack."
    ],
    terms: [["Kasus basis", "kondisi berhenti, mis. simpul laporan bernilai 1"], ["Langkah rekursif", "memanggil fungsi yang sama untuk tiap anak"], ["Call stack", "tumpukan panggilan yang belum selesai (LIFO)"],
      ["Kedalaman", "jumlah panggilan yang sedang bertumpuk"], ["Stack overflow", "error bila rekursi terlalu dalam / tanpa basis"]],
    illustration: "recursion",
    usage: {
      title: "Hitung, cari, dan tampilkan pohon wilayah",
      steps: [
        ["insertPath()", "Setiap laporan dimasukkan ke pohon wilayah, turun satu tingkat per panggilan."],
        ["count()", "Jumlah laporan tiap wilayah = jumlah dari semua anaknya; basis: simpul laporan = 1."],
        ["Render rekursif", "Panel <b>Pohon wilayah</b> dirender oleh fungsi yang memanggil dirinya untuk setiap anak."],
        ["findPath() + leaves()", "Klik wilayah → laporan di bawahnya dikumpulkan secara rekursif → tabel tersaring."]
      ],
      refs: [["structures.js", "RegionTree.count()", "hitung"], ["structures.js", "RegionTree.findPath()", "cari (DFS)"], ["structures.js", "RegionTree.insertPath()", "susun"], ["admin-page.js", "renderRegionTree()", "render & filter"]],
      view: "laporan", viewLabel: "Buka Semua laporan"
    },
    analysis: {
      ops: [["count(simpul)", "O(n)", "n = simpul di subtree"], ["findPath(nama)", "O(n)", "DFS sampai ketemu"], ["insertPath(path)", "O(k·d)", "k tingkat × d anak"], ["dfs(graph)", "O(V + E)", "rekursif per tetangga"]],
      space: "O(h) call stack, h = tinggi pohon (5)",
      pros: ["Kode pendek dan mengikuti bentuk data bertingkat", "Mudah dibuktikan benar (basis + langkah)", "Kedalaman pohon kecil, call stack aman"],
      cons: ["Setiap panggilan memakai memori call stack", "Rawan stack overflow pada data sangat dalam", "Sedikit lebih lambat dari loop"],
      alternatives: [["Loop + stack manual", "bisa, tetapi kode lebih panjang dan sulit dibaca"], ["Filter array berulang", "tidak memanfaatkan hierarki, hitungan diulang-ulang"]],
      conclusion: "\"Jumlah laporan suatu wilayah = jumlah laporan semua sub-wilayahnya\" adalah definisi rekursif, sehingga kodenya pun paling alami ditulis rekursif."
    }
  },
  tree: {
    no: "05", title: "Tree", principle: "Hierarki akar → daun", color: "#7a6cc4",
    tagline: "Data bertingkat dengan satu akar dan banyak cabang.",
    definition: [
      "Tree adalah struktur data <b>hierarkis</b> (non-linear) yang terdiri dari simpul dengan satu <b>akar</b> (<i>root</i>). Setiap simpul bisa punya <b>anak</b>; simpul tanpa anak disebut <b>daun</b> (<i>leaf</i>).",
      "GlowGrid memakai <b>general tree (n-ary)</b> karena satu wilayah bisa punya banyak sub-wilayah: Kota → Kecamatan → Kelurahan → Kategori → Laporan."
    ],
    terms: [["Root", "simpul teratas: Kota Surabaya"], ["Parent / Child", "hubungan induk–anak"], ["Leaf", "simpul tanpa anak: laporan"], ["Level / tinggi", "tingkat simpul; tinggi pohon GlowGrid = 4"],
      ["Subtree", "simpul beserta seluruh turunannya"], ["Traversal", "pre-order, post-order, level-order (in-order hanya untuk binary tree)"]],
    illustration: "tree",
    usage: {
      title: "Panel Pohon wilayah di Semua laporan",
      steps: [
        ["Susun hierarki", "Laporan disusun menjadi 5 tingkat: Kota → Kecamatan Pakal → 4 Kelurahan → Kategori → Laporan."],
        ["Bangun ulang", "Pohon dibangun ulang setiap data dimuat, jadi selalu sesuai database."],
        ["Rekap per simpul", "Panel <b>Pohon wilayah</b> menampilkan jumlah laporan di setiap simpul."],
        ["Pilih subtree", "Klik simpul = pilih subtree; tabel hanya berisi laporan di bawah simpul itu."]
      ],
      refs: [["structures.js", "buildRegionTree()", "menyusun pohon"], ["structures.js", "class RegionTree", "operasi tree"], ["admin-page.js", "renderRegionTree()", "panel & filter"]],
      view: "laporan", viewLabel: "Buka Semua laporan"
    },
    analysis: {
      ops: [["insertPath(path, laporan)", "O(k·d)", "buat simpul yang belum ada"], ["findPath(nama)", "O(n)", "DFS rekursif"], ["remove(nama)", "O(n)", "hapus subtree"], ["pre/post-order", "O(n)", "rekursif"], ["level-order", "O(n)", "iteratif dengan Queue"]],
      space: "O(n)",
      pros: ["Mencerminkan hierarki wilayah apa adanya", "Rekap per cabang tanpa menyaring ulang semua data", "Mudah diperluas ke kecamatan/kota lain"],
      cons: ["Perlu dibangun ulang saat data berubah, O(n)", "Pencarian nama tanpa indeks O(n)", "Simpul kosong tetap memakan memori"],
      alternatives: [["Filter array per kombinasi", "16 kombinasi kelurahan × kategori disaring berulang dari awal"], ["Binary tree", "satu simpul hanya boleh 2 anak, tidak cocok untuk 4 kelurahan"]],
      conclusion: "Wilayah administratif memang berbentuk pohon. Menyimpannya sebagai tree membuat rekap dan filter per wilayah menjadi satu kali penelusuran cabang."
    }
  },
  graph: {
    no: "06", title: "Graph", principle: "Simpul + sisi berbobot", color: "#c0694f",
    tagline: "Jaringan jalan antar-kelurahan untuk mencari rute terpendek.",
    definition: [
      "Graph adalah struktur data <b>non-linear</b> yang terdiri dari <b>simpul</b> (<i>vertex</i>) dan <b>sisi</b> (<i>edge</i>) penghubung. Sisi dapat diberi <b>bobot</b>, misalnya jarak.",
      "Graph GlowGrid <b>tak berarah dan berbobot</b> (km), disimpan sebagai <b>adjacency list</b>. Algoritma <b>Dijkstra</b> mencari jalur terpendek, sedangkan <b>BFS</b> dan <b>DFS</b> menelusuri semua simpul."
    ],
    terms: [["Vertex", "simpul: Depot Pakal + 4 kelurahan"], ["Edge & weight", "jalan penghubung dan jaraknya (km)"], ["Adjacency list", "setiap simpul menyimpan daftar tetangganya"],
      ["BFS", "telusur per lapis memakai Queue"], ["DFS", "telusur mendalam secara rekursif"], ["Dijkstra", "jalur terpendek memakai Priority Queue (bobot ≥ 0)"]],
    illustration: "graph",
    usage: {
      title: "Jarak dan rute teknisi",
      steps: [
        ["Peta jalan", "5 simpul (Depot + 4 kelurahan) dan 7 jalan berbobot km di Kecamatan Pakal."],
        ["dijkstra(Depot)", "Halaman <b>Teknisi</b> menghitung jarak terpendek dari depot ke setiap kelurahan."],
        ["Dipakai Linked List", "Jarak itu menentukan urutan rute bila urgensi sama, dan estimasi total km."],
        ["Dispatcher & peta", "Hasil Dijkstra antar-kelurahan disimpan di tabel <code>village_distance</code> untuk memilih teknisi terdekat; menu <b>Peta</b> menampilkan rute tiap teknisi."]
      ],
      refs: [["structures.js", "class WeightedGraph", "graph + Dijkstra"], ["structures.js", "PAKAL_EDGES", "data jalan"], ["teknisi-page.js", "graph.shortestPath()", "estimasi rute"], ["tahap1_dispatcher.sql", "village_distance", "teknisi terdekat"]],
      view: "peta", viewLabel: "Buka menu Peta"
    },
    analysis: {
      ops: [["addEdge / removeEdge", "O(1) / O(deg)", "tambah / tutup jalan"], ["dijkstra(asal)", "O((V+E) log V)", "dengan Priority Queue"], ["bfs(asal)", "O(V + E)", "per lapis, pakai Queue"], ["dfs(asal)", "O(V + E)", "mendalam, rekursif"]],
      space: "O(V + E)",
      pros: ["Memodelkan jaringan jalan apa adanya", "Dijkstra menjamin jalur terpendek (bobot ≥ 0)", "Jalan ditutup cukup hapus sisi, rute dihitung ulang"],
      cons: ["Bobot jarak masih perkiraan, belum data lalu lintas", "Dijkstra tidak untuk bobot negatif", "Graph besar butuh memori O(V + E)"],
      alternatives: [["Jarak garis lurus", "mengabaikan jalan yang benar-benar ada"], ["Adjacency matrix", "boros memori V² untuk graph jarang seperti peta jalan"]],
      conclusion: "Rute teknisi adalah masalah jaringan berbobot. Graph + Dijkstra memberi jarak terpendek yang lalu dipakai Linked List dan dispatcher."
    }
  }
};

/** Ilustrasi statis kecil untuk bagian Konsep. */
const ILL = {
  stack: `<div class="ill ill-stack"><span class="ill-arrow in">push ↓</span><span class="ill-arrow out">↑ pop</span>
    <div class="ill-plate top">Kembalikan GGR-2606<em>TOP</em></div><div class="ill-plate">Tolak GGR-2603</div><div class="ill-plate">Tugaskan GGR-2601</div><div class="ill-base"></div></div>`,
  queue: `<div class="ill ill-queue"><span class="ill-end">FRONT<br><small>keluar</small></span><div class="ill-q"><b>92</b>GGR-2602</div><div class="ill-q"><b>65</b>GGR-2604</div><div class="ill-q"><b>45</b>GGR-2601</div><span class="ill-end">REAR<br><small>masuk</small></span></div>
    <p class="ill-cap">Angka = prioritas. Prioritas sama → yang datang duluan keluar duluan.</p>`,
  linked: `<div class="ill ill-linked"><span class="ill-tag">HEAD</span><div class="ill-node"><b>GGR-2606</b><i>●</i></div><span>→</span><div class="ill-node"><b>GGR-2611</b><i>●</i></div><span>→</span><div class="ill-node"><b>GGR-2603</b><i>∅</i></div><span>→</span><code>null</code></div>
    <p class="ill-cap">Data + penunjuk <code>next</code>. Menyisip cukup mengalihkan penunjuk.</p>`,
  recursion: `<div class="ill ill-rec"><code>count("Kota Surabaya")</code><code style="--d:1">count("Kecamatan Pakal")</code><code style="--d:2">count("Benowo")</code><code style="--d:3">count("Lampu padam")</code><code style="--d:4" class="base">count("GGR-2601") = 1 ← basis</code><code style="--d:3" class="ret">↩ 2</code></div>`,
  tree: `<div class="ill ill-tree"><div class="t0">◉ Kota Surabaya <small>root</small></div><div class="t1">▣ Kecamatan Pakal</div><div class="t2">⌂ Benowo</div><div class="t3">◆ Lampu padam</div><div class="t4">• GGR-2601 <small>leaf</small></div><div class="t2">⌂ Pakal · Babat Jerawat · Sumber Rejo</div></div>`,
  graph: `<svg class="ill ill-graph" viewBox="0 0 300 150"><g class="e"><line x1="150" y1="125" x2="160" y2="65"/><line x1="150" y1="125" x2="255" y2="105"/><line x1="160" y1="65" x2="105" y2="22"/><line x1="160" y1="65" x2="40" y2="110"/><line x1="160" y1="65" x2="255" y2="105"/><line x1="105" y1="22" x2="40" y2="110"/><line x1="255" y1="105" x2="40" y2="110"/></g>
    <g class="w"><text x="164" y="100">0,9</text><text x="205" y="128">1,1</text><text x="140" y="38">1,8</text><text x="85" y="80">3,0</text><text x="210" y="78">1,3</text><text x="58" y="60">2,7</text><text x="96" y="104">3,5</text></g>
    <g class="v"><circle cx="150" cy="125" r="12"/><circle cx="160" cy="65" r="12"/><circle cx="105" cy="22" r="12"/><circle cx="40" cy="110" r="12"/><circle cx="255" cy="105" r="12"/></g>
    <g class="l"><text x="150" y="129">D</text><text x="160" y="69">P</text><text x="105" y="26">Bn</text><text x="40" y="114">SR</text><text x="255" y="109">BJ</text></g></svg>
    <p class="ill-cap">D = Depot, P = Pakal, Bn = Benowo, SR = Sumber Rejo, BJ = Babat Jerawat. Angka = km.</p>`
};

const SECTIONS = [["konsep", "Konsep"], ["penerapan", "Penerapan di GlowGrid"], ["simulasi", "Simulasi & kode"], ["analisis", "Analisis"]];

/** Kerangka halaman satu materi. Mengembalikan wadah untuk simulasi dan data nyata. */
export function structurePage(el, key, { label }) {
  const c = CONCEPT[key], i = ORDER.indexOf(key), prev = ORDER[i - 1], next = ORDER[i + 1];
  const a = c.analysis, u = c.usage;
  el.style.setProperty("--sc", c.color);
  el.innerHTML = `
    <header class="sp-hero"><div class="sp-no">${c.no}</div><div class="sp-head"><span class="sp-principle">${c.principle}</span><h2>${c.title}</h2><p>${c.tagline}</p></div>
      <nav class="sp-nav" aria-label="Bagian materi">${SECTIONS.map(([id, t], k) => `<button type="button" data-sec="${id}"><b>${k + 1}</b>${t}</button>`).join("")}</nav></header>

    <section class="sp-sec" data-secid="konsep"><h3 class="sp-title"><span>1</span>Konsep</h3>
      <div class="sp-concept"><div class="sp-def">${c.definition.map(p => `<p>${p}</p>`).join("")}
        <h4>Istilah & operasi kunci</h4><dl class="sp-terms">${c.terms.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl></div>
        <figure class="sp-ill">${ILL[c.illustration]}</figure></div></section>

    <section class="sp-sec" data-secid="penerapan"><h3 class="sp-title"><span>2</span>Penerapan di GlowGrid <small>${u.title}</small></h3>
      <ol class="sp-flow">${u.steps.map(([t, d], k) => `<li><i>${k + 1}</i><b>${t}</b><p>${d}</p></li>`).join("")}</ol>
      <div class="sp-refs"><span>Lokasi di kode:</span>${u.refs.map(([f, fn, role]) => `<code title="${role}">${f} · ${fn}</code>`).join("")}
        ${u.view ? `<button type="button" class="button tertiary sp-go" data-goto="${u.view}">${u.viewLabel} →</button>` : u.note ? `<em>${u.note}</em>` : ""}</div>
      <div class="sp-live"></div></section>

    <section class="sp-sec" data-secid="simulasi"><h3 class="sp-title"><span>3</span>Simulasi & kode program <small>memakai kelas yang sama dengan aplikasi</small></h3>
      <div class="sp-sim"></div></section>

    <section class="sp-sec" data-secid="analisis"><h3 class="sp-title"><span>4</span>Analisis</h3>
      <div class="sp-analysis">
        <div class="sp-card"><h4>Kompleksitas waktu</h4><table class="sp-table"><thead><tr><th>Operasi</th><th>Waktu</th><th>Keterangan</th></tr></thead><tbody>${a.ops.map(([o, b, n]) => `<tr><td><code>${o}</code></td><td><span class="big-o">${b}</span></td><td>${n}</td></tr>`).join("")}</tbody></table><p class="space-note">Memori: ${a.space}</p></div>
        <div class="sp-card"><h4>Kelebihan</h4><ul class="sp-pro">${a.pros.map(x => `<li>${x}</li>`).join("")}</ul><h4>Keterbatasan</h4><ul class="sp-con">${a.cons.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div class="sp-card"><h4>Mengapa bukan alternatif lain?</h4><ul class="sp-alt">${a.alternatives.map(([n, w]) => `<li><b>${n}</b>: ${w}</li>`).join("")}</ul></div>
      </div>
      <blockquote class="sp-conclusion"><b>Kesimpulan.</b> ${a.conclusion}</blockquote></section>

    <nav class="sp-pager">${prev ? `<button type="button" data-tab-go="${prev}">← ${label(prev)}</button>` : "<span></span>"}${next ? `<button type="button" data-tab-go="${next}" class="next">${label(next)} →</button>` : ""}</nav>`;
  el.querySelectorAll("[data-sec]").forEach(b => b.onclick = () => el.querySelector(`[data-secid="${b.dataset.sec}"]`).scrollIntoView({ behavior: "smooth", block: "start" }));
  return { sim: el.querySelector(".sp-sim"), live: el.querySelector(".sp-live") };
}

/** Halaman ikhtisar: alur laporan dan di mana setiap struktur data bekerja. */
export function overviewPage(el, { label }) {
  const flow = [
    ["Warga melapor", "AI menilai urgensi, laporan masuk antrean prioritas.", ["queue"]],
    ["Admin memutuskan", "Tugaskan atau tolak; setiap keputusan bisa diurungkan.", ["stack"]],
    ["Sistem menghitung jarak", "Dijkstra dari depot ke setiap kelurahan.", ["graph"]],
    ["Teknisi menjalankan rute", "Tugas tersusun urut prioritas lalu jarak.", ["linked"]],
    ["Admin merekap wilayah", "Jumlah laporan per kelurahan & kategori.", ["tree", "recursion"]]
  ];
  el.innerHTML = `
    <section class="ov-hero"><span class="section-kicker">Peta konsep</span><h2>Enam struktur data yang menjalankan GlowGrid</h2>
      <p>Setiap materi struktur data dipakai pada satu tahap nyata dalam perjalanan sebuah laporan, dari dikirim warga sampai direkap admin. Pilih materi untuk mempelajari konsep, penerapan, simulasi, kode, dan analisisnya.</p></section>
    <section class="ov-flow">${flow.map(([t, d, keys], k) => `<article><span class="ov-step">${k + 1}</span><b>${t}</b><p>${d}</p><div>${keys.map(x => `<button type="button" class="ov-chip" data-tab-go="${x}" style="--sc:${CONCEPT[x].color}">${CONCEPT[x].title}</button>`).join("")}</div></article>`).join('<i class="ov-arrow" aria-hidden="true">→</i>')}</section>
    <h3 class="ov-sub">Materi inti</h3>
    <section class="ov-grid">${["stack", "queue", "linked", "recursion", "tree", "graph"].map(x => { const c = CONCEPT[x]; return `<button type="button" class="ov-card" data-tab-go="${x}" style="--sc:${c.color}">
      <span class="ov-no">${c.no}</span><b>${c.title}</b><em>${c.principle}</em><p>${c.usage.title}</p><small>Pelajari →</small></button>`; }).join("")}</section>
    <h3 class="ov-sub">Pendukung</h3>
    <section class="ov-grid two"><button type="button" class="ov-card muted" data-tab-go="db"><span class="ov-no">DB</span><b>Database multi-user</b><em>Supabase · RLS</em><p>Tiga peran memakai satu database bersamaan.</p><small>Buka →</small></button>
      <button type="button" class="ov-card muted" data-tab-go="tests"><span class="ov-no">✓</span><b>Uji & ringkasan</b><em>29 uji unit · efisiensi</em><p>Bukti setiap struktur berjalan benar dan efisien.</p><small>Buka →</small></button></section>
    <section class="ov-tips"><h4>Saran urutan saat demo</h4><ol><li>Mulai dari peta konsep ini untuk menunjukkan alur laporan.</li><li>Buka tiap materi sesuai urutan: <b>Konsep → Penerapan → Simulasi → Analisis</b>.</li><li>Di bagian Simulasi, pakai tombol <b>data nyata</b> agar hasilnya sama dengan aplikasi.</li><li>Tutup dengan <b>Uji & ringkasan</b> sebagai bukti pengujian.</li></ol></section>`;
}
