# Jadwal belajar 2027 (Interactive Edition)
Buka `index.html`, atau aktifkan GitHub Pages (branch main, folder root).
- `index.html`: tampilan (template Vue) + tombol Mute/Unmute & kanvas konfeti
- `css/style.css`: gaya glassmorphism, efek tilt 3D, staggered animation, & timer UI
- `js/sound.js`: mesin efek suara sintetis (Web Audio API) tanpa file eksternal
- `js/data.js`: isi jadwal, level, motivasi
- `js/app.js`: logika (Vue 3), Pomodoro timer, animasi counter, tilt 3D, & konfeti
- `js/sync.js` & `js/config.js`: sinkronisasi cloud Supabase

## Sinkronisasi (Supabase)
1. Buat proyek di supabase.com.
2. SQL Editor: jalankan isi `supabase.sql`.
3. Authentication > Users > Add user (isi email dan kata sandi, centang auto confirm).
4. Authentication > Sign In / Providers: matikan "Allow new users to sign up".
5. Salin Project URL dan kunci publishable/anon ke `js/config.js`.
6. Unggah ke GitHub, buka menu Peta, lalu masuk.
