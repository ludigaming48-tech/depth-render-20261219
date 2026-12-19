# Render video "Warwolf: bendera putih yang ditolak raja" (08_warwolf) v1 di komputer Anda

Video ini: 15 shot (15 kalimat), 5 lokasi, sekitar 63 detik (waktu kata masih ESTIMASI), 1080x1920 (9:16), 30 fps. **Belum ada suara.**

1. Pasang Node.js LTS dan FFmpeg
   - Windows: `winget install OpenJS.NodeJS.LTS` lalu `winget install Gyan.FFmpeg`
   - Mac: `brew install node ffmpeg`
2. Di folder `code`: `npm install`
3. **Render 1080p Full light:** `npm run render -- 08_warwolf full hd`
   Hasil: `out/08_warwolf_full_hd.mp4`. Pengecekan (gate) jalan dulu; render hanya mulai kalau PASS. File lama tidak ditimpa.
4. Tes cepat (540x960): `npm run render -- 08_warwolf lite preview`
5. Suara (sesudah ada rekaman narasi):
   - Ganti waktu kata: `python3 src/engine/tools/timeline.py src/videos/08_warwolf/script.txt words.json narasi.wav src/videos/08_warwolf/timeline.ts`
   - Ekspor tanda waktu: `VIDEO=08_warwolf npx tsx --tsconfig src/videos/08_warwolf/tsconfig.json src/engine/tools/cues.ts > out/cues.json`
   - Campur: `python3 src/engine/tools/sfx_mix.py out/cues.json out/mix.wav --voice narasi.wav --video out/08_warwolf_full_hd.mp4 --mux out/video_suara.mp4`
   - Efek suara bawaan hanyalah placeholder sintetis.

## Yang berbeda dari video 4-7 (aturan variasi)
- 11 tokoh baru abad pertengahan: Raja Edward I (mahkota + tudung rantai + surcoat singa), ksatria, komandan Oliphant, 2 pembela tembok (helm topi baja + surcoat salib Santo Andreas), tukang kayu x2, insinyur, juru tulis (tonsur), biarawan, pelayan raja.
- 5 lokasi baru: perkemahan kepung + kastil Stirling (tembok, gerbang, menara, bukit batu), tenda perang (meja rencana), gereja beratap timbal + perancah, meja peta (tampak atas), ruang juru tulis (skriptorium).
- Palet abu-batu, biru-ungu atap, merah-emas heraldik, langit mendung; tanpa kota, tanpa lampu jalan.
- Ide kamera baru: ECU kain bendera lalu tarik ke pembela, crane naik dari balik bukit, orbit mengelilingi mesin yang dirakit, rel menyusur panji bulan, tampak atas meja peta, profil dengan garis label, kamera pengejar mengikuti batu menembus tembok, potong keras antara dua naskah.
- Mesin baru: kit `castle` (tembok bolong sungguhan, mesin Warwolf yang dirakit bertahap dengan fisika lengan-tali-batu, 4 mesin lempar kecil, gereja yang dilucuti, meja peta dengan rute yang digambar sendiri), 11 karakter + 4 topi (helm, mahkota, tudung rantai, chaperon) + 3 kostum (surcoat, tunik, jubah) + rambut tonsur di KEDUA tier rig.
- Gate baru (berlaku untuk semua video): `STAND_ON` di `solids.ts` mengajari gate FLOOR bahwa puncak tembok dan perancah adalah tempat berdiri yang sah; gate FGBLOCK tidak lagi salah menandai orang yang jauh di luar sisi frame.

## Isi cerita (fakta sudah diperiksa, sumber dicantumkan di layar bila hanya satu)
- Pengepungan Kastil Stirling, 1304: Edward I tiba 22 April 1304; lima tukang kayu utama dan lima puluh pekerja; timbal atap gereja Skotlandia dilucuti, dikirim dengan gerobak dari Brechin, Dunfermline dan St Andrews; komandan Sir William Oliphant; menyerah 24 Juli 1304; Oliphant dipenjara di London (Historic Environment Scotland dan Wikipedia).
- Edward menolak penyerahan sebelum Warwolf diuji (sumber yang sama).
- Berat batu 140 kg hanya disebut satu sumber (HES): tag di layar "BATU x 140 KG (HES)".
- **Diperdebatkan:** satu kronik menyebut batu pertama menembus dua tembok "bagai panah menembus kain"; sumber lain menyebut mesinnya baru jadi setelah penyerahan. Narasi menyebut KEDUANYA; lubang di tembok hanya muncul di shot k dengan tag "VERSI SATU KRONIK", lalu tembok kembali utuh.
- Peta rute timbal diberi tag "PETA SKEMA, BUKAN SKALA" (tanpa garis pantai).
- "Disebut terbesar" diberi tag "DISEBUT TERBESAR" (klaim sumber, bukan ukuran pasti).

## Yang masih kurang (jujur)
- Belum ada suara; waktu kata hanya perkiraan, jadi sinkronisasi gerak dan kata perlu dicek lagi setelah rekaman. Skrip `timeline.py` di atas menggantinya otomatis.
- Dicek lewat still gambar (Lite dan Full, 3 putaran perbaikan) dan gate (hard = 0, tanpa pengecualian). Belum dirender sebagai video penuh di sini; render penuh hanya bisa di komputer Anda.
- Mesin digambar lebih kecil dari aslinya (Warwolf asli lebih besar) agar muat di 9:16; kastil dan perkemahan skematis, bukan peta tepat.
- Kerumunan 50 pekerja dan puluhan pembela diwakili belasan figur (tag "± 30 PEMBELA", "+ 50 PEKERJA").
- Dua tokoh latar kadang terpotong tepi frame (9 peringatan lunak EDGE, tidak memblokir).
- Bagian belakang kepala tokoh bertudung rantai tampak sebagai blok abu-abu dengan pola titik; sudah disengaja (tudung rantai), tapi bila terasa membosankan sebutkan saja.
