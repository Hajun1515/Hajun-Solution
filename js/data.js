const days=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
const les=[['30–45 menit: review les','Ringkas materi hari itu, lalu istirahat']];
const utbk=[
[['19.00 PK','Aljabar, fungsi, eksponen, logaritma (20 soal)'],['20.00 PM','Soal cerita aljabar dan fungsi (10 soal)'],['20.40 Evaluasi','Buku Salah, bahas hasil tryout']],
[['19.00 Bangun ruang','Gambar dulu, lalu hitung (15 soal)'],['20.00 PK','Geometri dan perbandingan (15 soal)'],['20.40 Evaluasi','Catat rumus dan kesalahan']],
[['19.00 PU','Induktif, deduktif, kuantitatif (25 soal)'],['20.00 Literasi Inggris','2–3 teks'],['20.40 Evaluasi','10 kosakata baru']],
[['19.00 PM','Statistika dan peluang (15 soal)'],['20.00 MTL untuk STIS','1 konsep dan 8 soal'],['20.40 Evaluasi','Ulang 5 soal yang salah']],
[['19.00 PPU dan PBM','30 soal. Minggu tryout: ganti tryout TPS'],['20.00 Literasi Ilmu Pengetahuan','2–3 teks. Minggu tryout: tryout literasi'],['20.40 Evaluasi','Pilih 1 subtes terlemah']],les,les];
const m=(a,b)=>[['19.00 '+a,b],['20.30 Evaluasi','Bahas salah dan isi Buku Salah']];
const sekdin=[m('Matematika STIS','Aljabar dan fungsi. Tiap 2 minggu: simulasi sistem minus'),m('Geometri','Bangun ruang dan trigonometri'),m('SKD: TIU','Numerik, verbal, figural'),m('MTL','Limit, turunan, integral'),m('SKD: TWK dan TKP','Latihan dan pembahasan'),les,les];
const peta=[['Januari','Fondasi UTBK, registrasi akun SNPMB mulai 13 Jan'],['Februari','Daftar SNBP 2–16 Feb, tryout tiap 2 minggu'],['Maret','Tryout tiap minggu. Hasil SNBP 30 Mar, daftar UTBK 29 Mar–5 Apr'],['April','UTBK 20–29 April'],['Mei','Mulai pola sekdin'],['Juni','Hasil SNBT 1 Juni'],['Juli','Latihan STIS berwaktu, siapkan berkas'],['Agustus','Perkiraan daftar sekdin (pola 2026)'],['September','Perkiraan SKD (pola 2026)'],['Oktober','Perkiraan Tes Matematika STIS (pola 2026)']];
const LEVEL=['Level 1: Dasar','Level 2: Menengah','Level 3: Simulasi'];
const levelOf=d=>d>new Date(2027,3,30)?(d<new Date(2027,6,1)?0:d<new Date(2027,8,1)?1:2):(d<new Date(2027,2,1)?0:d<new Date(2027,3,1)?1:2);
const TOPIC={PK:['bilangan dan aljabar','fungsi','eksponen dan logaritma','perbandingan dan geometri'],PM:['soal cerita aljabar','data dan statistika','peluang','pemodelan fungsi'],PU:['penalaran induktif','penalaran deduktif','penalaran kuantitatif','campuran'],'Bangun ruang':['luas dan volume','jarak titik ke garis','jarak titik ke bidang','sudut'],MTL:['matriks','limit','turunan','integral'],Geometri:['bangun datar','bangun ruang','trigonometri','campuran'],'SKD: TIU':['numerik','verbal','figural','campuran']};
const HOW=['pahami konsep, tanpa batas waktu','soal sedang, pakai timer','soal sulit, waktu ketat seperti ujian'];
function leveled(title,sub,d){const l=levelOf(d),w=Math.round((monday(d)-new Date(2026,11,28))/6048e5),key=Object.keys(TOPIC).find(k=>title.endsWith(k));
if(title.includes('les'))return sub;
return sub.replace(/(\d+) soal(?! yang)/g,(m,n)=>Math.round(n*(1+l*.25))+' soal')+(key?'. Topik: '+TOPIC[key][((w%4)+4)%4]:'')+(title=='Evaluasi'?'':'. L'+(l+1)+': '+HOW[l])}
const QUOTES=['Satu soal yang dipahami lebih berharga daripada sepuluh yang ditebak.','Mulai dulu 10 menit, sisanya akan lebih ringan.','Salah hari ini berarti satu jebakan berkurang di hari ujian.','Kamu tidak harus sempurna, cukup lebih baik dari kemarin.','Capek boleh istirahat, lalu lanjut lagi.','Pelan tidak apa-apa, asalkan terus jalan.','Skor tryout adalah petunjuk, bukan penentu dirimu.','Fokus pada satu soal di depanmu.','Konsisten sedikit demi sedikit akan terkumpul.','Kesulitan di bangun ruang bisa dilatih, gambar dulu pelan-pelan.','Hargai usahamu hari ini.','Tidur cukup juga bagian dari persiapan.','Yang sulit sekarang bisa jadi biasa setelah diulang.','Jalanmu punya waktunya sendiri.'];
