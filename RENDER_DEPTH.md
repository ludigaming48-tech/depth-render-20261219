# Render video "Level kedalaman laut: gelas busa turun ke dasar Palung Mariana" (09_depth) v2 di komputer Anda

Video ini: 13 shot (13 kalimat), 6 lokasi (geladak kapal riset, kolom air laut, bangkai Titanic, dasar palung, dua kabin kapal selam, interior busa), sekitar 58 detik (waktu kata masih ESTIMASI), 1080x1920 (9:16), 30 fps, 44 posisi kamera (v1: 45, tapi hanya ±21 potongan yang terdeteksi; v2 menambah potongan antar-tempat). v1 disimpan di `versions/09_depth_v1`. **Belum ada suara.**

1. Pasang Node.js LTS dan FFmpeg
   - Windows: `winget install OpenJS.NodeJS.LTS` lalu `winget install Gyan.FFmpeg`
   - Mac: `brew install node ffmpeg`
2. Di folder `code`: `npm install`
3. **Render 1080p Full light:** `npm run render -- 09_depth full hd`
   Hasil: `out/09_depth_full_hd.mp4`. Pengecekan (gate) jalan dulu; render hanya mulai kalau PASS. File lama tidak ditimpa.
4. Tes cepat (540x960): `npm run render -- 09_depth lite preview`
5. Suara (sesudah ada rekaman narasi):
   - Ganti waktu kata: `python3 src/engine/tools/timeline.py src/videos/09_depth/script.txt words.json narasi.wav src/videos/09_depth/timeline.ts`
   - Ekspor tanda waktu: `VIDEO=09_depth npx tsx --tsconfig src/videos/09_depth/tsconfig.json src/engine/tools/cues.ts > out/cues.json`
   - Campur: `python3 src/engine/tools/sfx_mix.py out/cues.json out/mix.wav --voice narasi.wav --video out/09_depth_full_hd.mp4 --mux out/video_suara.mp4`
   - Efek suara bawaan hanyalah placeholder sintetis.

## Yang baru di v2 (jawaban atas "hasilnya masih kalah dari video acuan")
Perbandingan frame demi frame dengan Pirate Cannonballs menunjukkan 6 sebab; ini yang diubah:
1. **Latar kosong -> padat di setiap frame.** Di belakang kolom air kini ada lereng batu berlapis (dinding jauh + rak batu dekat + rak batu jauh + tiang batu) dengan isi per level: L1 terumbu (karang cabang, otak, kipas, tabung, rumput laut) dan hiu patroli; L2 spons vas, kipas laut; L3 spons kaca bercahaya, rantai cahaya, ubur-ubur besar; L4 cerobong hidrotermal dengan asap dan bara + cacing tabung; L5 cacing tabung dan rantai cahaya. Hanya bagian dalam jarak ±34 m dari kamera yang digambar (biaya frame tetap).
2. **Komposisi "gelas di tengah kegelapan" berulang -> divariasikan.** Tiga sisipan RUANG KENDALI (lokasi ke-7) memotong rangkaian itu; ada juga potongan ke hewan (penyu, cumi, ikan pemancing yang menerkam, gurita dumbo), haluan Titanic, jam, dan kabin.
3. **Hampir tak ada tokoh yang bereaksi -> kru bereaksi.** Ilmuwan, awak, dan awak muda di ruang kendali: sinyal kamera gelas padam saat "gelap total" (bergaya mengintip, mundur kaget, mengangkat bahu), angka tekanan ±380 atm ("empat ratus kali"), dan alarm merah saat "lebih dari seribu kali" (menjerit, terhuyung, mundur). Layar: angka kedalaman, kamera gelas, grafik zona dengan penanda.
4. **Level hanya papan -> tiap level punya kejadian.** L1 penyu dan kawanan ikan menemani gelas jatuh; L2 cumi berlomba lalu menyemprot tinta tempat gelas jatuh; L3 tiga ubur-ubur menyala bergiliran; ikan pemancing menerkam jaring; L5 gurita dumbo mendekat lalu pasukan amphipoda mengitari gelas; di dasar, gurita dan amphipoda menonton kapal selam.
5. **Penyusutan gelas baru terbaca di akhir -> terbaca sejak 3.000 m.** Garis putus-putus kuning = ukuran awal gelas, plus label "UKURAN AWAL"; di layar ruang kendali ada gelas diagram dengan garis yang sama.
6. **Cahaya datar -> cahaya per zona.** Lampu gelas membuat sinar, cerobong menyala oranye, ubur-ubur menyala, Titanic disorot; lapisan atmosfer zona dalam sedikit dicerahkan agar latar terbaca.
Catatan jujur: biota dan ruang kendali adalah ILUSTRASI (bukan klaim fakta); angka di layar kendali memakai aturan kasar "±1 atm per 10 m" dan tertulis "SKEMA". Hewan dekoratif tidak diberi label spesies.

## Yang berbeda dari video 4-8 (aturan variasi)
- Format baru "Levels" (seperti acuan Pirate Cannonballs): satu benda turun melewati lima papan level yang tergantung pada tali penanda; tiap papan punya judul zona dan rentang kedalaman. Tokoh utamanya BENDA berwajah (gelas busa dalam jaring oranye), bukan stickman; wajahnya punya 8 ekspresi (netral, senang, menyipit, kaget, berkeringat, tegang, kedip, nyengir) dan kerutan yang makin dalam seiring kedalaman.
- 7 tokoh baru: ilmuwan (helm putih + rompi oranye), awak kapal dan awak muda, penyelam (tudung hitam + masker oranye + tabung udara 3D), Piccard (kupluk merah), Walsh (topi putih + mantel biru tua), pilot Deepsea Challenger (overall hijau-toska); 3 topi baru (helm proyek, kupluk, tudung) dan 1 kostum baru (overall) di KEDUA tier rig.
- 7 lokasi (v2 menambah ruang kendali) dan kit baru `ocean` (oceanA-D): kapal riset + A-frame + winch, laut dengan permukaan dari bawah, lima papan level, panggung selam di tali, bangkai Titanic (haluan dibuat dari loft), paus Cuvier, ikan pemancing dengan umpan menyala, ubur-ubur dan kawanan ikan, dasar palung dengan batu dan cacing tabung, Trieste dan Deepsea Challenger dari luar, kabin bola baja dari dalam (jendela, konsol dengan alat ukur berwajah, stopwatch 20 menit), dan potongan melintang busa (sel udara yang mengecil ditekan panah merah).
- Warna berubah terus mengikuti kedalaman (atmosfer per frame): turkuois, cyan, biru, biru tua hampir hitam, ungu, hijau-hitam; matahari memudar dan lampu gelas menjadi sumber cahaya utama.
- Mesin baru (berlaku untuk semua video): properti kamera dinamis (kamera mengejar benda yang bergerak), `ATMOS(f)` (latar, kabut dan cahaya per frame), overlay `wipe` (gelembung menutup potongan antar tempat), gate lantai kamera per cerita (`CAM_FLOOR`), potongan keras tepat di batas frame untuk pindah dunia.
- Kamera: pengejar gelas ke bawah, tampak bawah ke permukaan, ECU umpan menyala, lalu tarik ke ikan pemancing, paus lewat (lebar), haluan Titanic dari bawah, jarum alat ukur (CU), potongan melintang busa, tampak atas ke palung, pendaratan, kabin dengan potongan keras, stopwatch, jendela, kemudian kapsul naik dengan garis kecepatan, tembus permukaan (percikan), meja dek (gelas biasa di samping gelas yang menyusut), ECU kedipan.

## Isi cerita (fakta sudah diperiksa)
- Zona laut (NOAA): cahaya 0-200 m, senja 200-1.000 m, tengah malam 1.000-4.000 m, abisal 4.000-6.000 m, hadal di atas 6.000 m.
- Penyelam tabung udara biasa dibatasi sekitar 50 m (tag "BATAS UDARA ± 50 M").
- Paus paruh Cuvier tercatat menyelam 2.992 m (tag "REKOR MAMALIA 2.992 M"); umpan ikan pemancing menyala karena bakteri.
- Titanic di sekitar 3.800 m, tekanan sekitar 400 kali permukaan; Challenger Deep sekitar 10.935 m, tekanan lebih dari 1.000 kali permukaan.
- 23 Januari 1960: Piccard dan Walsh dengan Trieste, sekitar 20 menit di dasar; 2012: James Cameron sendirian dengan Deepsea Challenger.
- Gelas busa menyusut karena udara di dalam busa terperas.

## Yang masih kurang (jujur)
- Belum ada suara; waktu kata hanya perkiraan, jadi sinkronisasi gerak dan kata perlu dicek lagi setelah rekaman (skrip `timeline.py` di atas menggantinya otomatis).
- Dicek lewat still gambar (Lite dan Full, 6 putaran perbaikan di v2) dan gate (hard = 0, 2 pengecualian tertulis: kamera Titanic dibaca "di balik" lambungnya sendiri, g0 dan g1). Belum dirender sebagai video penuh di sini; render penuh hanya bisa di komputer Anda.
- Kedalaman digambar DIPADATKAN (10.935 m = 170 m di dunia gambar); tag "SKALA DIPADATKAN" ada di layar.
- Model Trieste dan Deepsea Challenger disederhanakan (skema), bukan gambar teknik; kabin tampak lebih lega dari aslinya (kabin asli sangat sempit).
- Gelas yang menyusut: ukuran akhirnya adalah lisensi artistik (menyusut kuat, bukan angka pengukuran); jaring dibuat tidak ikut menyusut agar jelas terlihat.
- Satu gelas biasa di meja dek dipakai sebagai pembanding ukuran (tidak ada di cerita aslinya).
- 18 peringatan lunak EDGE (tokoh latar terpotong tepi frame) tidak memblokir.
- v2: beberapa potongan masih pendek (0,6 - 1,0 detik: sisipan hook, h1, i3, sebagian gerak dolly); sebagian besar memang bersambung (gerak kamera, bukan potongan).
- v2: karakter di dunia ini hanya ±1,2 m tinggi; ruang kendali dibuat sempit-tinggi agar pas di portrait, jadi terlihat "sempit" dibanding ruang asli.
- Belum dibandingkan dengan hasil render penuh di komputer Anda; mohon kirim hasil render v2 bila masih terasa kalah, dan sebutkan shot yang paling mengganggu.
