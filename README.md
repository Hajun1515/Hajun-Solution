# Jadwal belajar 2027
Buka `index.html`, atau aktifkan GitHub Pages (branch main, folder root).
- `index.html`: tampilan (template Vue)
- `css/style.css`: gaya
- `js/data.js`: isi jadwal, level, motivasi
- `js/app.js`: logika (Vue 3)

## Sinkronisasi (Supabase)
1. Buat proyek di supabase.com.
2. SQL Editor: jalankan isi `supabase.sql`.
3. Authentication > Users > Add user (isi email dan kata sandi, centang auto confirm).
4. Authentication > Sign In / Providers: matikan "Allow new users to sign up".
5. Salin Project URL dan kunci publishable/anon ke `js/config.js`.
6. Unggah ke GitHub, buka menu Peta, lalu masuk.
