// Momen visual tiap portal: pita "jalan malam" di bagian atas + kartu data yang hidup.
// Data dikirim halaman lewat event: gg:warga, gg:admin, gg:teknisi (tidak mengubah logika halaman).
import { buildPakalGraph, PAKAL_EDGES } from "./structures.js";
import { queuePriority } from "./data-service.js";
import { escapeHTML } from "./common.js";

const graph = buildPakalGraph();
const ACTIVE = ["Menunggu Verifikasi", "Ditugaskan", "Menuju Lokasi"];
const ago = d => {
  const m = Math.max(0, Math.round((Date.now() - new Date(d)) / 60000));
  return m < 60 ? `${m} menit lalu` : m < 1440 ? `${Math.round(m / 60)} jam lalu` : `${Math.round(m / 1440)} hari lalu`;
};
const km = n => Number.isFinite(n) ? n.toFixed(1).replace(".", ",") + " km" : "–";

// ---------- pita malam ----------
let sceneN = 0;
const SCENE_TPL = (() => {
  let s = 1, stars = "";
  for (let i = 0; i < 40; i++) { s = (s * 9301 + 49297) % 233280; const x = s / 233280 * 1200; s = (s * 9301 + 49297) % 233280; const y = s / 233280 * 200; stars += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i % 3 ? 1 : 1.4}" opacity="${(0.3 + (i % 4) * 0.15).toFixed(2)}"/>`; }
  const lamp = (x, top, ground, spread, cls) => `<g class="hl ${cls}" style="--hx:${x - 14}px;--hy:${top + 10}px">
    <g class="light"><polygon points="${x - 20},${top + 10} ${x - 8},${top + 10} ${x - 14 + spread},${ground} ${x - 14 - spread},${ground}" fill="url(#hcone)"/><ellipse cx="${x - 14}" cy="${ground}" rx="${spread * 1.1}" ry="${spread * .18}" fill="url(#hpool)"/></g>
    <path d="M${x} ${ground + 4} V${top + 10} q0 -10 -10 -10 h-8" fill="none" stroke="#050a1c" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="${x - 14}" cy="${top + 11}" rx="6" ry="2" fill="#ffe8b0"/><circle cx="${x - 14}" cy="${top + 12}" r="22" fill="url(#hhalo)" class="halo"/></g>`;
  return `<svg class="hero-scene" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070f26"/><stop offset="1" stop-color="#15275a"/></linearGradient>
  <linearGradient id="hcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98c" stop-opacity=".45"/><stop offset="1" stop-color="#ffd98c" stop-opacity="0"/></linearGradient>
  <radialGradient id="hpool"><stop offset="0" stop-color="#ffd98c" stop-opacity=".35"/><stop offset="1" stop-color="#ffd98c" stop-opacity="0"/></radialGradient>
  <radialGradient id="hhalo"><stop offset="0" stop-color="#ffe3a3" stop-opacity=".7"/><stop offset=".4" stop-color="#ffe3a3" stop-opacity=".15"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="320" fill="url(#hsky)"/><g fill="#cfdaf7">${stars}</g>
  <path d="M0 320 V262 h60 v-18 h44 v26 h52 v-40 h40 v30 h70 v-12 h50 v22 h36 v-30 h64 v34 h48 v-56 h42 v48 h60 v-22 h50 v30 h44 v-38 h56 v42 h40 v-26 h52 v34 h48 v-20 h60 v28 h44 V320 Z" fill="#0b1636"/>
  <g fill="#f3c46a"><rect x="636" y="236" width="5" height="7" opacity=".6"/><rect x="1066" y="252" width="5" height="7"/></g>
  <path d="M0 300 H1200 V320 H0Z" fill="#0a1431"/>
  ${lamp(716, 164, 306, 50, "a")}${lamp(812, 196, 306, 36, "b")}
  </svg>`;
})();
// id gradien harus unik: bila id yang sama ada di bagian yang tersembunyi, Chrome tidak menggambar gradiennya
const scene = () => { const k = ++sceneN; return SCENE_TPL.replace(/id="(h\w+)"/g, `id="$1${k}"`).replace(/url\(#(h\w+)\)/g, `url(#$1${k})`); };

function nightHero(hero) {
  if (!hero || hero.classList.contains("night")) return hero?.querySelector(".moment");
  hero.classList.add("night");
  hero.insertAdjacentHTML("afterbegin", scene());
  const text = hero.querySelector(":scope > div:not(.moment):not(.portal-summary)");
  hero.querySelectorAll(":scope > .button, :scope > .portal-summary").forEach(el => text.appendChild(el));
  hero.insertAdjacentHTML("beforeend", '<aside class="moment" aria-live="polite"></aside>');
  return hero.querySelector(".moment");
}

const LAMP = state => `<svg class="m-lamp ${state}" viewBox="0 0 80 120" aria-hidden="true">
  <g class="light"><polygon points="30,26 42,26 66,118 6,118" fill="url(#mcone)"/></g>
  <path d="M60 120 V22 q0 -12 -12 -12 h-6" fill="none" stroke="#2a3a66" stroke-width="4" stroke-linecap="round"/>
  <path d="M26 18 h20 l-4 7 h-12z" fill="#2a3a66"/><ellipse class="bulb" cx="36" cy="26" rx="7" ry="2.4"/>
  <circle class="halo" cx="36" cy="27" r="20" fill="url(#mhalo)"/>
  <defs><linearGradient id="mcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98c" stop-opacity=".5"/><stop offset="1" stop-color="#ffd98c" stop-opacity="0"/></linearGradient>
  <radialGradient id="mhalo"><stop offset="0" stop-color="#ffe3a3" stop-opacity=".8"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></radialGradient></defs></svg>`;

// ---------- warga: laporan terakhir sebagai lampu ----------
const STEPS = ["Menunggu Verifikasi", "Ditugaskan", "Menuju Lokasi", "Selesai"];
const STEP_LABEL = ["Dilaporkan", "Ditugaskan", "Menuju lokasi", "Selesai"];
document.addEventListener("gg:warga", ({ detail: { reports } }) => {
  const box = nightHero(document.querySelector('.portal-hero[data-view="lapor"]'));
  if (!box) return;
  const last = [...reports].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
  if (!last) {
    box.innerHTML = `<div class="m-head"><small>Laporan terakhir</small></div><div class="m-row">${LAMP("off")}<div class="m-body"><b>Belum ada laporan</b><p class="m-state">Ada lampu padam di sekitar Anda? Tandai titiknya di formulir di bawah.</p></div></div>`;
    return;
  }
  const idx = STEPS.indexOf(last.status), rejected = last.status === "Ditolak";
  const state = last.status === "Selesai" ? "on" : idx >= 1 ? "work" : "off";
  const tech = last.technicianName ? escapeHTML(last.technicianName) : "Teknisi";
  const msg = { "Menunggu Verifikasi": "Lampu masih padam. Laporan menunggu verifikasi admin.", "Ditugaskan": `${tech} sudah ditugaskan untuk memperbaiki.`,
    "Menuju Lokasi": `${tech} sedang menuju lokasi.`, "Selesai": "Lampu sudah menyala kembali.", "Ditolak": "Laporan ditolak admin. Lihat alasannya di riwayat." }[last.status];
  box.innerHTML = `<div class="m-head"><small>Laporan terakhir</small><a href="#riwayat">Riwayat</a></div>
    <div class="m-row">${LAMP(rejected ? "off" : state)}<div class="m-body"><span class="m-id">${escapeHTML(last.id)}</span><b>${escapeHTML(last.category)}</b><span class="m-meta">${escapeHTML(last.village)} · ${ago(last.createdAt)}</span>
    <p class="m-state">${msg}</p></div></div>
    <ol class="m-steps ${rejected ? "rejected" : ""}">${STEP_LABEL.map((l, i) => `<li class="${!rejected && i < idx ? "done" : !rejected && i === idx ? (i === 3 ? "done lit" : "now") : ""}"><i></i>${l}</li>`).join("")}</ol>`;
});

// ---------- admin: peta malam Pakal ----------
const POS = { "Sumber Rejo": [60, 44], "Benowo": [70, 172], "Pakal": [180, 92], "Depot Pakal": [296, 76], "Babat Jerawat": [266, 176] };
document.addEventListener("gg:admin", ({ detail: { reports, queue } }) => {
  const box = nightHero(document.querySelector(".admin-hero"));
  if (!box) return;
  const by = {};
  reports.filter(r => ACTIVE.includes(r.status)).forEach(r => { (by[r.village] ||= []).push(r); });
  const dark = Object.keys(POS).filter(v => v !== "Depot Pakal" && by[v]?.length).length;
  const edges = PAKAL_EDGES.map(([a, b, w]) => { const [x1, y1] = POS[a], [x2, y2] = POS[b], t = a === "Babat Jerawat" && b === "Sumber Rejo" ? .6 : .5;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><text class="w" x="${x1 + (x2 - x1) * t}" y="${y1 + (y2 - y1) * t - 5}">${String(w).replace(".", ",")}</text>`; }).join("");
  const nodes = Object.entries(POS).map(([v, [x, y]]) => {
    if (v === "Depot Pakal") return `<g class="n depot"><rect x="${x - 7}" y="${y - 7}" width="14" height="14" rx="3"/><text x="${x}" y="${y - 14}">Depot</text></g>`;
    const list = by[v] || [], n = list.length, hot = list.some(r => (r.urgency ?? 0) >= 70);
    return `<g class="n ${n ? (hot ? "dark hot" : "dark") : "lit"}"><circle class="ring" cx="${x}" cy="${y}" r="${n ? 15 : 13}"/><circle class="core" cx="${x}" cy="${y}" r="${n ? 9 : 7}"/>${n ? `<text class="c" x="${x}" y="${y + 4}">${n}</text>` : ""}<text x="${x}" y="${y + (y > 150 ? 32 : -22)}">${v}</text></g>`;
  }).join("");
  const top = queue[0];
  box.innerHTML = `<div class="m-head"><small>Peta malam Kecamatan Pakal</small><a href="#peta">Peta lengkap</a></div>
    <svg class="m-map" viewBox="0 0 360 214" role="img" aria-label="Graf jalan antarkelurahan dan jumlah laporan aktif">${edges}${nodes}</svg>
    <div class="m-legend"><span><i class="lit"></i>Terang</span><span><i class="dark"></i>Ada laporan aktif</span><span class="m-dim">${dark} dari 4 kelurahan</span></div>
    <div class="m-next">${top ? `<small>Antrean teratas</small><b>${escapeHTML(top.id)} · ${escapeHTML(top.village)}</b><span class="m-score">P ${Math.round(queuePriority(top))}</span>` : "<small>Antrean kosong</small><b>Semua laporan sudah ditangani</b>"}</div>`;
});

// ---------- teknisi: rute malam ini ----------
document.addEventListener("gg:teknisi", ({ detail: { tasks } }) => {
  const box = nightHero(document.querySelector(".technician-hero"));
  if (!box) return;
  if (!tasks.length) {
    box.innerHTML = `<div class="m-head"><small>Rute malam ini</small></div><div class="m-row">${LAMP("on")}<div class="m-body"><b>Tidak ada tugas aktif</b><p class="m-state">Semua lampu di rute Anda menyala. Tugas baru akan muncul di bawah.</p></div></div>`;
    return;
  }
  let from = "Depot Pakal", total = 0;
  const legs = tasks.slice(0, 5).map(r => { const d = graph.shortestPath(from, r.village).distance; from = r.village; if (Number.isFinite(d)) total += d; return { r, d }; });
  const next = tasks[0];
  box.innerHTML = `<div class="m-head"><small>Rute malam ini</small><span class="m-dim">${tasks.length} titik · ${km(total)}</span></div>
    <ol class="m-route"><li class="depot"><i></i><b>Depot</b><span>mulai</span></li>${legs.map(({ r, d }, i) => `<li class="${i === 0 ? "next" : ""}"><i></i><b>${escapeHTML(r.village)}</b><span>${km(d)}</span></li>`).join("")}</ol>
    <div class="m-next"><small>Berikutnya</small><b>${escapeHTML(next.id)} · ${escapeHTML(next.category)}</b><span class="m-score ${next.urgency >= 70 ? "hot" : ""}">${next.urgency}</span></div>`;
});

// ---------- header halaman lain: pita malam ringkas ----------
function stripHeads() {
  document.querySelectorAll(".view-head:not(.night-strip)").forEach(h => { h.classList.add("night-strip"); h.insertAdjacentHTML("afterbegin", scene()); });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", stripHeads); else stripHeads();
