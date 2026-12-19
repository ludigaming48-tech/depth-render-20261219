# Perubahan traffic v2 (dibanding traffic_kit_v1)

Cara render: lihat RENDER_TRAFFIC.md (`npm run render -- 05_traffic full hd` = 1080x1920).

## Diperbaiki
- Aksi tuas: tangan polisi benar-benar memegang gagang tuas (`grab`), lengan tiang ikut bergerak, tidak ada lagi pose T. Ada aksi baru: tuas, mengendus, bertahan, mengintip, terhuyung, memasang.
- Ledakan dibuat ulang (bola api oranye + asap gelap + puing), tidak lagi balon warna-warni.
- Wajah polisi hangus setelah ledakan (`soot`), sesuai narasi "terbakar parah".
- Lokasi kedua: ruang bankir (shot d) dengan bohlam ide dan model tiang. Plus bidikan udara di shot m/n.
- Setiap kereta punya kuda; kereta lewat di depan pejalan kaki; tiang roboh benar-benar jatuh; pekerja listrik, bilik pengendali, kabel dengan percikan.
- Tidak ada blur: DOF dimatikan (`dof 0`), tanpa whip. Overlay (BUM!, 50+ TAHUN, label tanggal) ukurannya benar dan tidak terpotong (label menyesuaikan panjang teks).
- Lampu listrik yang mati benar-benar gelap; garis putih aneh di lampu dihapus. Tong sampah penghalang kamera dihapus.
- Kecepatan jalan <= 1,2 m/s; karakter lebih besar di layar (MS/MCU).
- Rig Full sekarang punya semua aksi yang dipakai (sebelumnya render Full bisa crash di frame pertama yang memakai aksi baru). `check_rig_parity.py` mengecek ini.
- Gate sekarang juga mengecek kereta, kuda, tiang, bilik (`DYN_SOLIDS`). Satu pengecualian tercatat: kereta lewat di depan pejalan kaki di shot c (OCCL c0, sekitar 0,5 detik, sengaja).
- Skrip render 1080p lintas sistem (`render.mjs`), kerangka efek suara (`cues.ts`, `sfx_mix.py`), perbaikan angka caption di 09_REFERENCE_WORKFLOW.md.

## Belum / masih lemah (jujur)
- Belum ada suara narasi; efek suara bawaan hanya placeholder sintetis.
- Lokasi tetap sedikit: satu jalan (siang/sore/malam) + satu ruangan. Acuan memakai lebih banyak lokasi.
- Tanah/jalan masih gelap dan ungu; karakter di bidikan lebar masih kecil.
- Kuda dan kereta berbentuk kotak (gaya sederhana), belum seluwes acuan.
- Belum dirender penuh di server (hanya still di 60+ titik waktu). Render pertama ada di komputer Anda: lihat hasilnya, lalu kirim balik.
- 04_barber (v4 lama) tetap video lama; hanya bug overlay yang tak terlihat diperbaiki.
