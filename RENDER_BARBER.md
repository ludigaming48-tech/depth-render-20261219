# Render video "Tiang barber (v4, versi lama)" (04_barber) v2 di komputer Anda

Video lama (v4). Aksi karakternya masih lemah; pakai 05_traffic sebagai acuan kualitas terbaru. **Belum ada suara** (lihat langkah 5).

1. Pasang Node.js LTS dan FFmpeg
   - Windows: `winget install OpenJS.NodeJS.LTS` lalu `winget install Gyan.FFmpeg`
   - Mac: `brew install node ffmpeg`
2. Di folder `code`: `npm install`
3. **Render 1080p Full light (cara paling mudah, semua sistem):**
   `npm run render -- 04_barber full hd`
   Hasil: `out/04_barber_full_hd.mp4` (1080x1920). Pengecekan (gate) jalan dulu; render hanya mulai kalau PASS. File lama tidak ditimpa (nama baru diberi _b, _c, ...).
4. Tes cepat (540x960, lebih ringan): `npm run render -- 04_barber lite preview`
   Atau klik dua kali `render.bat` (Windows) / `render.command` (Mac) dan pilih **Full HD (1080x1920)**.
   Catatan: kalau memakai `set VIDEO=... && ...` di cmd, spasi sebelum `&&` ikut masuk ke nilai. Pakai `npm run render` supaya aman.
5. Suara (opsional, sesudah ada rekaman narasi):
   - Ekspor tanda waktu: `npx tsx --tsconfig src/videos/04_barber/tsconfig.json src/engine/tools/cues.ts > out/cues.json` (di Windows cmd: set VIDEO=04_barber dulu, lalu jalankan perintah itu)
   - Campur narasi + efek suara: `python3 src/engine/tools/sfx_mix.py out/cues.json out/mix.wav --voice narasi.wav --video out/04_barber_full_hd.mp4 --mux out/video_suara.mp4`
   - Efek suara bawaan adalah **placeholder sintetis** (hanya untuk mendengar timing). Ganti dengan sampel asli lewat `--samples folder` (whoosh.wav, boom.wav, pop.wav, hit.wav).
   - Untuk waktu kata yang tepat dari rekaman asli, ganti `timeline.ts` memakai `src/engine/tools/timeline.py`.
