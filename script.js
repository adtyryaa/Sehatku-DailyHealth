"use strict";

/* Helper*/
const $ = (id) => document.getElementById(id);

function kunciTanggal(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const t = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${t}`;
}

/*  Navbar mobile  */
$("menuBtn").addEventListener("click", () => {
  const nav = $("nav");
  const open = nav.classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
});
document.querySelectorAll("#nav a").forEach((a) =>
  a.addEventListener("click", () => $("nav").classList.remove("open"))
);

$("tahun").textContent = new Date().getFullYear();

/* Data tips */
const tips = [
  { kat: "nutrisi", ikon: "🥗", judul: "Perbanyak sayur & buah", isi: "WHO menyarankan makan minimal 400 gram sayur dan buah per hari." },
  { kat: "nutrisi", ikon: "🧂", judul: "Kurangi garam", isi: "WHO merekomendasikan konsumsi garam kurang dari 5 gram (sekitar 1 sendok teh) per hari." },
  { kat: "nutrisi", ikon: "🍬", judul: "Batasi gula tambahan", isi: "Kurangi minuman manis. Air putih adalah pilihan terbaik untuk menemani aktivitas." },
  { kat: "aktivitas", ikon: "🚶", judul: "Bergerak setiap hari", isi: "Orang dewasa disarankan aktivitas fisik intensitas sedang minimal 150 menit per minggu (WHO)." },
  { kat: "aktivitas", ikon: "🧍", judul: "Jangan duduk terlalu lama", isi: "Sambil ngerjain tugas, berdiri dan regangkan badan beberapa menit setiap satu jam." },
  { kat: "aktivitas", ikon: "🪜", judul: "Pilih tangga", isi: "Kalau lantainya tidak terlalu tinggi, naik tangga bisa jadi olahraga ringan harian." },
  { kat: "mental", ikon: "🧘", judul: "Ambil jeda sejenak", isi: "Latihan napas pelan beberapa menit bisa membantu tubuh lebih rileks saat stres tugas." },
  { kat: "mental", ikon: "💬", judul: "Cerita ke orang terpercaya", isi: "Kalau terasa berat, jangan dipendam sendiri. Bicara ke teman, keluarga, atau konselor kampus." },
  { kat: "mental", ikon: "📵", judul: "Istirahat dari layar", isi: "Beri waktu mata dan pikiran lepas dari gawai, apalagi sebelum tidur." },
  { kat: "tidur", ikon: "😴", judul: "Tidur cukup", isi: "Orang dewasa umumnya butuh minimal 7 jam tidur per malam (CDC)." },
  { kat: "tidur", ikon: "⏰", judul: "Jam tidur konsisten", isi: "Usahakan tidur dan bangun di jam yang mirip setiap hari, termasuk akhir pekan." },
  { kat: "tidur", ikon: "🌙", judul: "Kamar yang nyaman", isi: "Buat kamar gelap, tenang, dan sejuk supaya tidur lebih nyenyak." }
];

/*Tips hari ini (berganti tiap hari)*/
(function tipHariIni() {
  const hari = Math.floor(Date.now() / 86400000);
  const t = tips[hari % tips.length];
  $("tipHariIni").textContent = `${t.ikon} ${t.judul}: ${t.isi}`;
  $("tanggalHariIni").textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
})();

/*Render tips + filte*/
function renderTips(kategori) {
  const grid = $("tipsGrid");
  grid.innerHTML = "";
  tips
    .filter((t) => kategori === "semua" || t.kat === kategori)
    .forEach((t) => {
      const el = document.createElement("article");
      el.className = "tip";
      el.innerHTML = `<div class="ikon">${t.ikon}</div><h3></h3><p></p>`;
      el.querySelector("h3").textContent = t.judul;
      el.querySelector("p").textContent = t.isi;
      grid.appendChild(el);
    });
}
$("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderTips(btn.dataset.kat);
});
renderTips("semua");

/* BMI (klasifikasi Asia-Pasifik, WHO) */
function kategoriBMI(bmi) {
  if (bmi < 18.5) return { nama: "Berat badan kurang", warna: "#4aa3df", saran: "Coba tambah asupan makanan bergizi dan konsultasikan ke ahli gizi bila perlu." };
  if (bmi < 23)   return { nama: "Normal", warna: "#1f9d6b", saran: "Bagus! Pertahankan pola makan seimbang dan aktivitas fisik rutin." };
  if (bmi < 25)   return { nama: "Berat badan berlebih (berisiko)", warna: "#e0a100", saran: "Mulai perhatikan porsi makan dan tingkatkan aktivitas fisik." };
  return { nama: "Obesitas", warna: "#d9534f", saran: "Disarankan berkonsultasi dengan dokter atau ahli gizi untuk panduan yang sesuai." };
}

$("bmiForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const berat = parseFloat($("berat").value);
  const tinggiCm = parseFloat($("tinggi").value);
  const err = $("bmiError");
  err.textContent = "";

  if (!berat || !tinggiCm || berat <= 0 || tinggiCm < 50 || tinggiCm > 260) {
    err.textContent = "Masukkan berat (kg) dan tinggi (cm) dengan angka yang valid ya.";
    return;
  }

  const m = tinggiCm / 100;
  const bmi = berat / (m * m);
  const k = kategoriBMI(bmi);
  // posisi pin: skala 12 - 36
  const pos = Math.min(100, Math.max(0, ((bmi - 12) / (36 - 12)) * 100));

  $("bmiHasil").innerHTML = `
    <p class="muted">BMI kamu</p>
    <p class="angka">${bmi.toFixed(1)}</p>
    <span class="kategori" style="background:${k.warna}">${k.nama}</span>
    <div class="bar"><div class="pin" style="left:${pos}%"></div></div>
    <div class="bar-label"><span style="left:0%">12</span><span style="left:27%">18.5</span><span style="left:46%">23</span><span style="left:54%">25</span><span style="left:100%">36+</span></div>
    <p style="margin-top:14px">${k.saran}</p>`;
});

/* Pelacak air minum*/
const TARGET = 8;
const KEY = "sehatku_air";

function bacaAir() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch { return {}; }
}
function simpanAir(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* abaikan */ }
}

function tampilAir() {
  const data = bacaAir();
  const hariIni = data[kunciTanggal()] || 0;
  $("waterCount").textContent = hariIni;
  $("waterFill").style.height = Math.min(100, (hariIni / TARGET) * 100) + "%";
  $("waterMsg").textContent =
    hariIni === 0 ? "Yuk mulai minum!" :
    hariIni < TARGET ? `Kurang ${TARGET - hariIni} gelas lagi, semangat!` :
    "Target tercapai. Keren! 🎉";

  // riwayat 7 hari
  const wrap = $("waterHistory");
  wrap.innerHTML = "";
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const jml = data[kunciTanggal(d)] || 0;
    const col = document.createElement("div");
    col.className = "col";
    const tinggi = Math.min(100, (jml / TARGET) * 100) * 0.6;
    col.innerHTML = `<div class="b ${jml >= TARGET ? "done" : ""}" style="height:${tinggi}px" title="${jml} gelas"></div>${d.toLocaleDateString("id-ID", { weekday: "short" })}`;
    wrap.appendChild(col);
  }
}

function ubahAir(delta) {
  const data = bacaAir();
  const k = kunciTanggal();
  data[k] = Math.max(0, Math.min(20, (data[k] || 0) + delta));
  simpanAir(data);
  tampilAir();
}
$("waterAdd").addEventListener("click", () => ubahAir(1));
$("waterMinus").addEventListener("click", () => ubahAir(-1));
$("waterReset").addEventListener("click", () => {
  const data = bacaAir();
  data[kunciTanggal()] = 0;
  simpanAir(data);
  tampilAir();
});
tampilAir();

/*Kalkulator jam tidur */
function format(d) {
  return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false }).replace(".", ":");
}

$("tidurForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nilai = $("jamBangun").value;
  if (!nilai) return;

  const [jam, menit] = nilai.split(":").map(Number);
  const bangun = new Date();
  bangun.setHours(jam, menit, 0, 0);

  const SIKLUS = 90;   // menit
  const TERLELAP = 15; // menit
  const pilihan = [6, 5, 4]; // jumlah siklus

  const item = pilihan.map((n) => {
    const tidur = new Date(bangun.getTime() - (n * SIKLUS + TERLELAP) * 60000);
    const lama = (n * SIKLUS) / 60;
    return `<li><span>${n} siklus (±${lama.toString().replace(".", ",")} jam tidur)</span><strong>${format(tidur)}</strong></li>`;
  }).join("");

  $("tidurHasil").innerHTML = `
    <p class="muted">Agar bangun jam <strong>${format(bangun)}</strong>, kamu bisa mulai tidur pada:</p>
    <ul class="jam-list">${item}</ul>`;
});
