# Playbook: IB dan Pengurusan
Versi 1, 1 Jan 2027. Baca sebelum setiap analisis client, laporan GM atau kerja rangkaian IB.
Hierarki: strategi/arahan-ceo.md > SOP trading dan pematuhan > playbook ini. Playbook ini tidak meluluskan belanja, iklan, mesej kepada orang luar atau teknik trading baru.

## 1. Siapa guna
- **Syafiq (IB Retention Analyst, Valetax):** peraturan 1 hingga 8, dan 14.
- **Hakim (GM Trade Like Maza) dan Claude (CEO):** semua.
- **Staff lain:** ikut skop dalam carta staff terkini. Kalau kerja kau IB, guna 1 hingga 9. Kalau kau GM, guna 9 hingga 14. El Zahra Travel guna bahagian pengurusan sahaja (9 hingga 13).

Tanda sumber: [S1] dan seterusnya = lihat bahagian 7. **Data sendiri** = log repo ini. **Pertimbangan** = cadangan penulis, belum diuji pada data kita, boleh diubah.

## 2. Peraturan kerja (ikut kesan)
1. **Client dulu, lot kemudian.** Setiap cadangan mesti lulus soalan: "Kalau komisen kosong, masih elok untuk client?" Kalau tidak, buang. Kenapa: ganjaran ikut volum boleh jadi konflik kepentingan, jadi kebajikan client mesti didahulukan. ESMA (Eropah) menganggap bayaran staff ikut volum sebagai konflik yang firma mesti buktikan boleh dikawal, dan pendedahan sahaja tidak cukup untuk model yang untung bila client rugi [S1]. Itu peraturan Eropah, kita ambil prinsipnya. Selari dengan mesej IB Development Asyraf: jaga client, berani suruh client berhenti dulu.
2. **Lot tidak boleh jadi KPI tunggal.** Setiap kali sebut lot, sebut juga bilangan client aktif dan bahagian lot 10 client teratas. Ini terpakai pada staff, sub-IB, leaderboard dan kempen ganjaran. Ganjaran ikut lot: hantar sebagai isu konflik untuk keputusan Asyraf, jangan promosi terus. Sumber: [S1], data sendiri.
3. **Tiada tarikh, tiada dakwaan dorman.** Export mesti ada: ID client, tarikh daftar, tarikh deposit pertama, tarikh trade pertama, tarikh trade terakhir, lot setiap bulan, status aktif. Tanpa tarikh, buat gambaran semasa sahaja dan tulis "trend tidak boleh dikira". Sumber: data sendiri (21 Nov, 21 Dis).
4. **Kunci satu definisi dan tulis dalam setiap laporan.** (Pertimbangan)
   - Aktif: sekurang-kurangnya 1 trade ditutup dalam bulan kalendar itu (guna untuk peraturan 5 dan 6). Kira "aktif 1 lot ke atas" secara berasingan untuk banding dengan laporan lama. Trader lot kecil yang jaga risiko ialah client sihat, bukan client lemah.
   - Senyap: 14 hingga 29 hari tiada trade. Status hari ini dikira berasingan daripada aktif bulan itu, ikut trade terakhir; 0 hingga 13 hari = segar. Dorman: 30 hingga 89 hari. Hilang: 90 hari ke atas.
   - Belum mula: sudah deposit, belum pernah trade.
5. **Baca ikut cohort, bukan jumlah.** Kumpulkan client ikut bulan trade pertama. Kadar kekal = (client cohort yang aktif pada bulan N ÷ jumlah asal cohort) × 100. Baca melintang untuk nampak bila mereka jatuh; baca menurun untuk banding cohort pada umur sama. Kenapa: client baru yang ramai boleh menyorok client lama yang hilang. Sumber: [S2].
6. **Imbangkan angka sebelum hantar.** Aktif bulan ini = aktif bulan lepas − yang hilang + baru yang trade + yang kembali. Tak seimbang bermaksud definisi bercampur: cari puncanya atau tulis terus "belum seimbang". Banding bulan penuh dengan bulan penuh, atau hari 1 hingga 23 dengan hari 1 hingga 23. Dalam cohort 50 orang, 5 orang sahaja sudah ubah 10 mata peratus [S2], jadi sebut bilangan bersama peratus.
7. **Follow-up ikut sebab, bukan suruh trade semula.** Susunan: belum mula (bantu teknikal), volume jatuh lebih 50% (tanya khabar), dorman (tanya sebab), hilang (satu mesej terakhir). Catat sebab dengan kod: rugi, sibuk, rehat, masalah teknikal, pindah broker, tak faham. "Rehat" ialah jawapan yang baik. Jangan ajak top up, jangan tawar bonus untuk balik modal, jangan pujuk orang yang guna duit keperluan. Client kata berhenti, kita berhenti. Hanya Mr Hazrul dan pasukan manusia yang hantar mesej.
8. **Jangan janji client kekal selamanya.** Kajian Taiwan (day trader saham, 1992 hingga 2006): lebih 75% berhenti dalam 2 tahun, dan trader yang rugi menyumbang sebahagian besar volum [S3]. Pasaran lain, jadi jangan guna sebagai sasaran kita. Pengajaran: volum tinggi bukan bukti client berjaya, dan bulan awal paling penting untuk ajar risiko. Calon coaching dipilih ikut keperluan (baru mula, lot turun naik mendadak, minta bantuan), bukan ikut lot sahaja.
9. **Semak undang-undang sebelum masuk pasaran atau tukar mesej.**
   - Malaysia: SC (Julai 2024) kata promosi produk pasaran modal tertentu kepada pengikut dengan harapan dapat komisen perlukan lesen, dan syarikat yang dipromosi patut disemak di Investment Checker [S4]. Ulasan pihak ketiga (DNH): ayat "bukan nasihat kewangan" tidak dengan sendirinya menghapuskan keperluan lesen [S5]. Jadi disclaimer wajib, tetapi ia bukan perisai.
   - Indonesia: Bappebti pernah hentikan seminar broker luar tanpa izin pada 2019 kerana promosi, latihan dan pertemuan turut dilarang [S6]. Bidang kuasa kini melibatkan OJK juga, semak versi terbaru.
   - Staff AI tidak buat rumusan undang-undang. Isu lesen terus kepada Asyraf untuk semakan peguam.
10. **Rangkaian IB: kualiti dulu, bilangan kemudian.** (Pertimbangan) IB baru lalu 4 pintu: (a) faham larangan janji untung dan signal, (b) boleh terang risiko dan cara dia dibayar, (c) ada rekod follow-up mingguan, (d) kadar kekal cohort 60 hari dia disemak. Tambah kumpulan baru hanya selepas kumpulan semasa lepas pintu (d). Hak channel, client dan syarat keluar mesti bertulis sebelum mula. IB tidak pegang password atau duit client, dan tidak trade bagi pihak client.
11. **Laporan GM: keputusan di atas, butiran di bawah.** Asyraf minta laporan PENUH (arahan-ceo.md), jadi jangan buang butiran. Letak ringkasan maksimum 8 baris di atas: Keputusan perlu (maksimum 3, setiap satu ada cadangan, tarikh akhir dan akibat jika tiada jawapan), Merah, Berubah, Pemilik. Tiada keputusan? Tulis "Tiada keputusan hari ini".
12. **Masalah sama 2 kali = tukar cara, bukan ulang ayat.** Kali pertama: catat. Kali kedua: GM cari punca, nama pemilik, tarikh siap dan pilihan lain. Kali ketiga: naik kepada Claude (CEO) sebagai item Merah. Hakim melapor dan cadang; ORG.md tidak benarkan dia ubah sistem. Sumber: data sendiri.
13. **OKR kecil dan ikut hasil.** Google cadang 3 hingga 5 objektif dengan kira-kira 3 key result setiap satu, ditulis sebagai hasil dan bukan aktiviti, dan OKR tidak sama dengan penilaian prestasi staff [S7]. Kita guna maksimum 2 objektif setiap bisnes sebab pasukan kecil (pertimbangan). "Hantar 4 laporan" ialah aktiviti. "Client belum mula turun separuh" ialah hasil. Tiada baseline? Key result pertama ialah dapatkan baseline.
14. **Data client kekal di luar repo.** Repo ini awam: agregat sahaja, tiada nama, ID, telefon, link IB atau angka komisen. Kumpulan kurang 5 orang ditulis "kurang 5".

**Tempoh tanpa keputusan (lihat arahan-ceo.md):** catat dalam log dan simpan. Peraturan 12 tidak mengatasi arahan ini.

## 3. Semak sebelum hantar (ya/tidak)
1. Tempoh, sumber data dan definisi aktif/dorman ditulis?
2. Bulan penuh dibanding dengan bulan penuh?
3. Angka seimbang ikut peraturan 6, atau ditanda "belum seimbang"?
4. Lot disertakan dengan client aktif dan bahagian 10 teratas?
5. Cadangan masih elok untuk client kalau komisen kosong?
6. Tiada ajakan top up, lot besar atau kejar balik rugi?
7. Setiap masalah ada pemilik dan tarikh?
8. Keputusan yang diminta boleh dijawab dengan "OK" atau "tidak"?
9. Masalah yang berulang sudah ditukar caranya?
10. Tiada data client, RM, link atau token dalam repo?

## 4. Kesilapan yang data kita sendiri tunjuk
- **Tunggu fail setiap Isnin.** 6 daripada 6 run berjadual Syafiq (23 Nov hingga 28 Dis) bermula tanpa fail. Analisis hanya jadi bila Asyraf hantar kemudian. Untuk 7, 14 dan 28 Dis tiada analisis minggu itu dalam log.
- **Bulan sama, dua jawapan.** Bilangan aktif Oktober dilapor dengan dua angka berlainan (log 23 Nov dan 1 Dis). Definisi tidak ditulis, jadi tiada siapa boleh kata mana betul.
- **Angka tak seimbang.** Aktif tolak dorman campur baru tidak sama dengan jumlah aktif dalam log 1 Dis. Mungkin "baru" termasuk yang belum trade, tetapi tak dijelaskan.
- **Bulan separuh.** Dorman nampak dua kali ganda pada tengah bulan berbanding selepas bulan tamat. Sebahagiannya mungkin cuma belum trade lagi bulan itu.
- **Bergantung pada sedikit orang.** Sebahagian besar lot datang daripada sedikit client dalam tiga laporan; angka dalam laporan peribadi. Tempoh export tidak sama, jadi ini amaran, bukan trend yang sah.
- **GM ulang status.** "Tunggu export Valetax" muncul dalam 6 laporan GM (14 hingga 18 dan 20 Dis). "Gold Hari Ni tak keluar" dilapor sejak 30 Nov, punca pada prompt hanya dibaiki 8 Dis.
- **Log kosong.** Beberapa log GM hanya tulis "Laporan harian dihantar" (contoh 21 hingga 24 Dis), jadi masalah berulang tak boleh dikesan daripada log.

## 5. Contoh: laporan IB Malaysia, 21 Dis
**Biasa:** "[X] client, [X] aktif, [X] tiada trade, [X] deposit belum trade, [X] follow-up. Dorman tak boleh dikira. Tunggu data."

**Terbaik (angka sama, terus boleh buat keputusan; angka sebenar hanya dalam laporan peribadi):**
> KEPUTUSAN 1: OK kalau Mr Hazrul export sendiri setiap Isnin sebelum 10 pagi, format 7 lajur? Cadangan: OK. Jawab sebelum [tarikh]. Kalau tidak, dorman kekal tak nampak bulan depan.
> MERAH: [X] client aktif, 10 teratas pegang [X]% lot. Cadangan: semak kesihatan mereka, bukan minta trade lebih. Pemilik: Syafiq, siap [tarikh].
> BUAT DULU: [X] orang sudah deposit tapi belum trade. Tanya tersekat di mana. Pemilik: Mr Hazrul, 48 jam.
> TAK TAHU: retention dan dorman, sebab export tiada tarikh. Aktif = 1 lot ke atas, jadi trader lot kecil tak dikira.
> Butiran penuh di bawah.

**Draf mesej dorman (Mr Hazrul semak dan hantar):** "Salam bro, lama tak nampak. Bukan nak suruh trade ni, nak tanya khabar je. Kau tengah rehat, atau ada benda yang tersangkut? Kalau tengah rehat, elok, takyah paksa. Kalau ada benda tak faham, bagitau, kita tengok sama-sama."

**Contoh OKR IB Malaysia:** Objektif: client baru mula dengan betul dan kekal belajar. KR1: export bertarikh diterima 4 daripada 4 minggu. KR2: baseline kadar kekal hari 30 dan 60 siap untuk 3 cohort. KR3: sebab berhenti direkod untuk 80% client dorman yang membalas.

## 6. Ukuran dan ambang (pertimbangan; semak semula selepas 8 minggu data)
| Ukuran | Kuning | Merah dan tindakan |
|---|---|---|
| Export lengkap sampai Isnin | lewat 1 kali | 2 kali berturut: GM cadang pemilik dan cara baru |
| 10 teratas daripada jumlah lot | lebih 50% | lebih 60%: masuk ringkasan GM |
| Belum mula (deposit, tiada trade) | lebih 7 hari | lebih 14 hari: senarai Mr Hazrul hari itu |
| Kadar kekal hari 30, cohort 30 orang ke atas | turun 5 mata | turun 10 mata: cari sebab sebelum tambah client |
| Client aktif turun tetapi lot naik | 1 bulan | 2 bulan: semak risiko galakan lot |
| Aduan janji untung atau desakan | 1 | terus kepada Asyraf, tahan bahan itu |
| Masalah sama dalam laporan GM | 2 kali | 3 kali: naik kepada CEO |
| Keputusan tergantung | 3 hari | 7 hari: cadang tutup, tukar atau beri pilihan lalai yang selamat |

## 7. Sumber (dibaca 1 Jan 2027)
- [S1] ESMA, soal jawab CFD, 2016, Eropah, mungkin sudah dikemas kini: https://www.mfsa.mt/wp-content/uploads/2018/12/updated-qa_on_cfds_other_speculative_products.pdf
- [S2] Amplitude, analisis cohort (vendor): https://amplitude.com/explore/analytics/cohort-retention-analysis
- [S3] Kajian day trader Taiwan, laman Prof. Odean, Berkeley: https://faculty.haas.berkeley.edu/odean/papers/day%20traders/day%20trading%20and%20learning%20110217.pdf
- [S4] Suruhanjaya Sekuriti Malaysia, 18 Jul 2024: https://www.sc.com.my/resources/media/media-release/sc-issues-guidance-for-finfluencers
- [S5] Ulasan pihak ketiga DNH, bukan teks rasmi SC: https://dnh.com.my/guidance-note-on-provision-of-investment-advice-by-financial-influencers-aka-finfluencers/
- [S6] Hukumonline, 23 Jul 2019: https://www.hukumonline.com/berita/a/bappebti-hentikan-seminar-pbk-tak-berizin-lt5d36ba43ce693/?page=all
- [S7] Google re:Work, OKR: https://rework.withgoogle.com/en/guides/set-goals-with-okrs
- Data sendiri: logs/ 21 Nov hingga 31 Dis 2026, ORG.md, strategi/arahan-ceo.md.

**Semak semula:** 1 Mac 2027, atau lebih awal bila peraturan SC, Bappebti atau OJK berubah, atau selepas 4 export bertarikh diterima.
