# Render video "Oven microwave: dari cokelat yang meleleh" (06_microwave) v1 di komputer Anda

Video ini: 14 shot (13 kalimat), 8 lokasi, sekitar 65 detik (perkiraan; waktu kata masih ESTIMASI), 1080x1920 (9:16), 30 fps. **Belum ada suara.**

1. Pasang Node.js LTS dan FFmpeg
   - Windows: `winget install OpenJS.NodeJS.LTS` lalu `winget install Gyan.FFmpeg`
   - Mac: `brew install node ffmpeg`
2. Di folder `code`: `npm install`
3. **Render 1080p Full light:** `npm run render -- 06_microwave full hd`
   Hasil: `out/06_microwave_full_hd.mp4`. Pengecekan (gate) jalan dulu; render hanya mulai kalau PASS. File lama tidak ditimpa.
4. Tes cepat (540x960): `npm run render -- 06_microwave lite preview`
5. Suara (sesudah ada rekaman narasi):
   - Ganti waktu kata: `python3 src/engine/tools/timeline.py src/videos/06_microwave/script.txt words.json narasi.wav src/videos/06_microwave/timeline.ts`
   - Ekspor tanda waktu: `VIDEO=06_microwave npx tsx --tsconfig src/videos/06_microwave/tsconfig.json src/engine/tools/cues.ts > out/cues.json`
   - Campur: `python3 src/engine/tools/sfx_mix.py out/cues.json out/mix.wav --voice narasi.wav --video out/06_microwave_full_hd.mp4 --mux out/video_suara.mp4`
   - Efek suara bawaan hanyalah placeholder sintetis.

## Isi cerita (fakta sudah diperiksa)
- Percy Spencer, insinyur Raytheon, 1945: cokelat di saku meleleh dekat radar aktif. Kisah ini beredar luas tetapi Wikipedia mencatat tidak ada sumber primer yang kuat, jadi narasi memakai "kisah yang beredar".
- Popcorn dan telur meledak: bagian dari kisah yang sama.
- Paten diajukan Raytheon 8 Oktober 1945.
- Radarange pertama: sekitar 1,8 m, sekitar 340 kg, sekitar US$ 5.000, didinginkan air; awalnya disewakan terutama ke hotel dan restoran.
- Oven meja Amana Radarange untuk rumah: 1967, US$ 495.
- Angka produksi magnetron tidak dicantumkan karena sumbernya saling bertentangan.

## Yang masih kurang (jujur)
- Belum ada suara; waktu kata hanya perkiraan, jadi sinkronisasi gerak dan kata perlu dicek lagi setelah rekaman.
- Dicek lewat still gambar (Lite dan Full), belum dirender sebagai video penuh di sini.
- Lantai dan jalan pada cahaya emas agak ungu gelap (gaya grading kit).
