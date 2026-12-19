# Render video "Pasir Basah: rahasia menarik patung 58 ton" (07_egypt) v1 di komputer Anda

Video ini: 15 shot (15 kalimat), 7 lokasi, sekitar 65 detik (waktu kata masih ESTIMASI), 1080x1920 (9:16), 30 fps. **Belum ada suara.**

1. Pasang Node.js LTS dan FFmpeg
   - Windows: `winget install OpenJS.NodeJS.LTS` lalu `winget install Gyan.FFmpeg`
   - Mac: `brew install node ffmpeg`
2. Di folder `code`: `npm install`
3. **Render 1080p Full light:** `npm run render -- 07_egypt full hd`
   Hasil: `out/07_egypt_full_hd.mp4`. Pengecekan (gate) jalan dulu; render hanya mulai kalau PASS. File lama tidak ditimpa.
4. Tes cepat (540x960): `npm run render -- 07_egypt lite preview`
5. Suara (sesudah ada rekaman narasi):
   - Ganti waktu kata: `python3 src/engine/tools/timeline.py src/videos/07_egypt/script.txt words.json narasi.wav src/videos/07_egypt/timeline.ts`
   - Ekspor tanda waktu: `VIDEO=07_egypt npx tsx --tsconfig src/videos/07_egypt/tsconfig.json src/engine/tools/cues.ts > out/cues.json`
   - Campur: `python3 src/engine/tools/sfx_mix.py out/cues.json out/mix.wav --voice narasi.wav --video out/07_egypt_full_hd.mp4 --mux out/video_suara.mp4`
   - Efek suara bawaan hanyalah placeholder sintetis.

## Yang berbeda dari video 4-6 (aturan variasi)
- 11 tokoh baru: gubernur (kilt + ikat kepala emas), penuang air (kain kepala biru-putih), 3 penarik, mandor, bocah pembawa air, arkeolog (topi pet + rompi hijau), fisikawan + profesor (jas lab), anak pantai.
- 6 lokasi baru: lembah Nil + jalur tarik, tambang batu, halaman makam dengan relief, lab fisika, dunia dalam pasir (butiran raksasa), pantai.
- Palet oker-pirus dengan aksen biru air; tanpa jalan kota, tanpa lampu jalan, tanpa cahaya emas.
- Ide kamera baru: ECU relief lalu potong keras ke tokoh nyata, tilt-up reveal patung, orbit mengelilingi butiran, track menyusur barisan penarik, tampak atas barisan.
- Mesin baru: kit `desert`, 11 karakter + 2 topi (nemes, fillet) + 2 kostum (kilt, jas lab) di KEDUA tier rig, opsi `OPTS` pada `look.ts` (tanpa lampu jalan, bayangan matahari seluas dunia).

## Isi cerita (fakta sudah diperiksa, 2 sumber atau lebih)
- Patung raksasa Djehutihotep (gubernur provinsi Hare, Mesir Tengah, sekitar 1900 SM): sekitar 58 ton, hampir 7 m (6,8 m); lukisan makam di Deir el-Bersha menunjukkan 172 pria menarik kereta luncur dan seorang pria menuang cairan di depannya.
- Universitas Amsterdam, 2014 (Bonn dkk., Physical Review Letters): kadar air yang pas kira-kira menggandakan kekerasan pasir dan menurunkan gaya tarik sekitar setengahnya.
- "Apa orang Mesir tahu?" dinarasikan sebagai **dugaan**; sebagian peneliti menilai tuangan air itu ritual. Narasi menyebut keduanya.
- Penutup: istana pasir hanya berdiri bila pasirnya basah (efek yang sama).

## Yang masih kurang (jujur)
- Belum ada suara; waktu kata hanya perkiraan, jadi sinkronisasi gerak dan kata perlu dicek lagi setelah rekaman.
- Dicek lewat still gambar (Lite dan Full) dan gate (hard = 0), belum dirender sebagai video penuh di sini.
- Patung digambar 4,4 m (bukan 6,8 m) agar muat di 9:16; tag "±6,8 M" menyebut ukuran aslinya.
- 16 penarik di layar mewakili 172 pria (tag "172 PRIA").
- Gate: hard = 0, tetapi `FGBLOCK` di shot kerumunan dikecualikan dengan alasan tertulis di `src/videos/07_egypt/solids.ts` (kerumunan adalah subjeknya, atau positif palsu penarik jauh di luar frame).
- Lantai lab dan dunia butiran masih agak "datar" (biru terang). Perlu mata Anda; sebutkan bila mau lebih gelap/berpola.
