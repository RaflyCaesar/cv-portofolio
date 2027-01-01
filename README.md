# CV & Portofolio Interaktif

[Buka portofolio](https://raflycaesar.github.io/cv-portofolio/)

Website statis ini menampilkan profil, riwayat pendidikan, pengalaman, proyek, dan keahlian. Pengunjung dapat menyaring riwayat berdasarkan kategori dan mencari kata kunci secara bersamaan. Tema tersimpan di browser. Cetak CV menyertakan seluruh riwayat, termasuk entri yang tersembunyi oleh filter.

## Struktur

| File | Fungsi |
| --- | --- |
| `index.html` | Struktur halaman dan kontrol interaktif |
| `data.json` | Sumber seluruh data CV dan skor penilaian diri |
| `script.js` | Pemuatan data dengan Fetch API, manipulasi DOM, filter, tema, dan cetak |
| `style.css` | Tampilan responsif, warna tingkat keahlian, dan tata letak cetak A4 |
| `lanskap.js` | Ilustrasi Canvas dengan palet siang dan malam |

## Menjalankan secara lokal

Jalankan `python -m http.server 8000` dari folder proyek, lalu buka [localhost](http://localhost:8000/). Gunakan server HTTP agar browser dapat memuat JSON.

## Memperbarui CV

Edit `data.json`. Isi `tahun_selesai` dengan `null` atau string kosong untuk kegiatan yang masih berlangsung. Durasi menunjukkan selisih tahun kalender. Entri yang dimulai dan berakhir pada tahun yang sama hanya menampilkan tahunnya.

Skor keahlian menggunakan skala 0–100. Nilai 85 ke atas mendapat label Mahir, 70–84 Menengah, dan di bawah 70 Dasar.

GitHub Pages menggunakan folder utama cabang `main`.
