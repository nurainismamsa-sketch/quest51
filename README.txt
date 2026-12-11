QUEST 51 — Starter project

Isi folder:
- index.html: struktur halaman aplikasi
- style.css: desain baby blue, white, black, pastel
- app.js: XP, checklist quest, mystery reward, catatan, localStorage
- manifest.json: identitas PWA
- service-worker.js: cache dasar agar aplikasi bisa dibuka offline setelah pertama kali dimuat

Cara mencoba:
1. Ekstrak ZIP.
2. Upload folder ke layanan hosting statis yang mendukung HTTPS (misalnya GitHub Pages atau Netlify).
3. Buka URL website dari Chrome Android.
4. Pilih menu browser > "Add to Home screen" / "Install app".

Catatan:
- PWA/service worker membutuhkan HTTPS atau localhost.
- Data awal disimpan di browser/perangkat yang digunakan (localStorage), belum tersinkron antarperangkat.
- Jadwal dan target pada tampilan ini masih contoh Day 1; belum menjadi kalender 51 hari final.
