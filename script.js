"use strict";

const pilih = selector => document.querySelector(selector);
const tahunIni = new Date().getFullYear();
const kategori = ["Semua", "Pendidikan", "Pengalaman", "Proyek"];
let aktif = "Semua";

function elemen(tag, isi, kelas) {
  const node = document.createElement(tag);
  if (isi != null) node.textContent = isi;
  if (kelas) node.className = kelas;
  return node;
}

function tingkatKeahlian(skor) {
  if (skor >= 85) return { label: "Mahir", warna: "hijau" };
  if (skor >= 70) return { label: "Menengah", warna: "biru" };
  return { label: "Dasar", warna: "oranye" };
}

function hitungDurasi(tahunMulai, tahunSelesai) {
  const berjalan = tahunSelesai == null || String(tahunSelesai).trim() === "";
  const akhir = berjalan ? tahunIni : Number(tahunSelesai);
  const selisih = akhir - Number(tahunMulai);
  if (!berjalan && selisih === 0) return String(tahunMulai);
  const durasi = selisih === 0 ? "< 1 tahun" : selisih + " tahun";
  return tahunMulai + " – " + (berjalan ? "Sekarang" : akhir) + " · " + durasi;
}

function tampilProfil(profil) {
  document.title = profil.nama + " | CV & Portofolio";
  pilih("#nama").append(profil.nama, elemen("span", "."));
  pilih("#tagline").textContent = profil.tagline;
  pilih("#tentang").textContent = profil.tentang;
  pilih("#nim").textContent = "NIM " + profil.nim;
  pilih("#email span").textContent = profil.email;
  pilih("#email").href = "mailto:" + profil.email;
  pilih("#credit").textContent = "© " + tahunIni + " " + profil.nama;
}

function buatRiwayat(item) {
  const kartu = elemen("article");
  const info = elemen("div", null, "meta");
  const periode = hitungDurasi(item.tahun_mulai, item.tahun_selesai);
  info.append(elemen("strong", item.kategori), elemen("span", periode));
  const judul = elemen("h3", item.judul);
  if (item.tautan && item.tautan.startsWith("https://github.com/")) {
    const link = elemen("a", "↗");
    link.href = item.tautan;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = "Lihat " + item.judul + " di GitHub";
    link.setAttribute("aria-label", link.title);
    judul.append(link);
  }
  kartu.append(info, judul, elemen("p", item.instansi, "instansi"), elemen("p", item.deskripsi));
  if (item.teknologi) {
    const teknologi = elemen("div", null, "tags");
    item.teknologi.forEach(nama => teknologi.append(elemen("span", nama)));
    kartu.append(teknologi);
  }
  kartu.dataset.kategori = item.kategori;
  return kartu;
}

function saringRiwayat() {
  const kata = pilih("#cari").value.trim().toLowerCase();
  let jumlah = 0;
  for (const kartu of document.querySelectorAll("#daftar article")) {
    const cocok = aktif === "Semua" || kartu.dataset.kategori === aktif;
    kartu.hidden = !(cocok && kartu.textContent.toLowerCase().includes(kata));
    if (!kartu.hidden) jumlah++;
  }
  document.querySelectorAll("#filter button").forEach(tombol => {
    tombol.setAttribute("aria-pressed", tombol.textContent === aktif);
  });
  pilih("#hasil").classList.toggle("sr-only", jumlah > 0);
  pilih("#hasil").textContent = jumlah ? jumlah + " riwayat ditampilkan" :
    "Tidak ada hasil. Coba kata kunci atau kategori lain.";
}

function tampilKeahlian(daftar) {
  for (const { nama, skor } of daftar) {
    const { label, warna } = tingkatKeahlian(skor);
    const baris = elemen("li", null, warna);
    const bar = elemen("progress");
    bar.max = 100;
    bar.value = skor;
    bar.setAttribute("aria-label", nama);
    baris.append(elemen("strong", nama), elemen("span", label, "badge"),
      elemen("span", skor + "%", "persen"), bar);
    pilih("#skill").append(baris);
  }
}

function aturTema(gelap) {
  document.documentElement.dataset.tema = gelap ? "gelap" : "terang";
  const tombol = pilih("#tema");
  tombol.setAttribute("aria-pressed", gelap);
  tombol.title = gelap ? "Beralih ke mode terang" : "Beralih ke mode gelap";
  tombol.querySelector("use").setAttribute("href", gelap ? "#sun" : "#moon");
  if (typeof gambarLanskap === "function") gambarLanskap(gelap);
}

let temaAwal = "terang";
try { temaAwal = localStorage.getItem("tema") || temaAwal; } catch {}
aturTema(temaAwal === "gelap");
pilih("#tema").addEventListener("click", () => {
  aturTema(document.documentElement.dataset.tema !== "gelap");
  try { localStorage.setItem("tema", document.documentElement.dataset.tema); } catch {}
});
pilih("#cetak").addEventListener("click", () => window.print());

async function muatCV() {
  try {
    const respons = await fetch("./data.json");
    if (!respons.ok) throw new Error("HTTP " + respons.status);
    const { profil, riwayat, keahlian } = await respons.json();
    tampilProfil(profil);
    tampilKeahlian(keahlian);
    pilih("#daftar").append(...riwayat.map(buatRiwayat));
    for (const nama of kategori) {
      const tombol = elemen("button", nama);
      tombol.type = "button";
      tombol.addEventListener("click", () => {
        aktif = nama;
        saringRiwayat();
      });
      pilih("#filter").append(tombol);
    }
    pilih("#cari").addEventListener("input", saringRiwayat);
    saringRiwayat();
    pilih("#pesan").hidden = true;
    pilih("#cv").hidden = false;
    pilih("#cetak").disabled = false;
  } catch (error) {
    pilih("#pesan").textContent = location.protocol === "file:" ?
      "Buka CV melalui GitHub Pages atau server lokal agar data.json dapat dimuat." :
      "Data CV gagal dimuat. Coba muat ulang halaman.";
    console.error(error);
  }
}
muatCV();
