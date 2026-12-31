# Playbook: Iklan Berbayar (Meta Ads)
## 1. Siapa guna
- Kamal (Ads Manager) dan Farah (Marketing Director): webinar Trade Like Maza.
- Staff iklan brand lain: ikut skop yang Asyraf beri.
- Baca sebelum: tulis teks iklan, cadang kempen, semak laporan, atau sentuh Pixel.
- Playbook ini TIDAK meluluskan belanja, iklan baru, atau menghidupkan kempen. Itu keputusan Asyraf. arahan-ceo.md dan SOP trading mengatasi semua di bawah.

Tanda: [RASMI] dokumen asal platform atau undang-undang. [LAPORAN] media melaporkan sumber asal. [DATA SENDIRI] log iklan akaun webinar Nov hingga Dis 2026. [PENDAPAT] amalan pengamal atau tafsiran kami, uji dahulu.
## 2. Peraturan kerja (ikut kesan)
### 1. Asingkan iklan PENDIDIKAN daripada iklan BROKER.
Buat: iklan webinar menjual kelas sahaja. Tiada nama broker, link IB, bonus deposit atau ajakan buka akaun dalam iklan, borang dan landing page webinar. Kenapa: Meta melarang iklan dagangan CFD [RASMI, S1]. Emas di broker runcit biasanya CFD, jadi iklan yang bawa orang buka akaun berisiko tinggi ditolak [PENDAPAT]. Polisi itu tidak menyebut kursus trading sebagai dikecualikan, jadi jangan anggap webinar automatik selamat.
### 2. Iklan IB: hanya ikut skop bertulis daripada Asyraf.
Buat: tiada cadangan pelancaran sehingga Asyraf sahkan skop dan dokumen. Semakan lesen dan soalan undang-undang dibuat di luar repo. 
- Malaysia: garis panduan iklan SC yang disemak berkuat kuasa 1 Nov 2025. Orang yang mempromosi produk pasaran modal atas inisiatif sendiri pun dikira pengiklan [RASMI, S3]. Promosi produk tanpa lesen boleh jadi kesalahan jenayah [LAPORAN, S4].
- Indonesia: Pasal 49(1a) UU 10/2011 melarang tawaran kontrak derivatif tanpa izin Bappebti, termasuk melalui promosi, rekrutmen, latihan dan seminar [RASMI, S5; teks yang dibaca belum memuat pindaan kemudian]. Rujuk peguam sebelum apa-apa promosi di Indonesia.
- Contoh sebenar: seminar broker asing OctaFX dihentikan Bappebti pada 2019 kerana tiada izin [LAPORAN, S6].
### 3. Indonesia: semak regulator mana yang pegang produk itu, setiap kali.
Buat: tulis tarikh semakan dalam fail kempen. Jangan tulis "diawasi OJK" atau "resmi Bappebti" tanpa nombor izin. Kenapa: derivatif berasaskan efek (indeks, saham tunggal) sudah berpindah ke OJK [RASMI, S7]. POJK 15/2026 pula memindahkan pengawasan bursa mineral dan komoditi strategik (BMKS) secara berperingkat, dan bursa itu dijadualkan mula 1 Jan 2027 [LAPORAN, S8]. Kedudukan emas dan forex runcit belum dapat kami sahkan.
### 4. Betulkan ukuran dahulu, baru nilai iklan.
Buat: InitiateCheckout bila orang tekan pakej atau mula isi borang, bukan bila page dibuka (sama dengan app-website.md peraturan 11). Purchase hanya selepas bayaran berjaya, dengan nilai dan mata wang sebenar. Padankan jumlah Purchase dengan sistem bayaran setiap minggu. Kenapa: InitiateCheckout kita lebih banyak daripada Landing Page View sejak November, tanda ia menyala bila page dibuka. Jangan guna untuk optimasi atau audiens "panas" sehingga dibetulkan [DATA SENDIRI].
### 5. Pixel dan CAPI: hantar dua-dua, dengan ID yang sama.
Buat: `eventID` di Pixel sama dengan `event_id` di CAPI, dan nama event sama. Guna nombor pesanan sebagai ID supaya refresh page tidak mencipta jualan baru. Kenapa: Meta mengesyorkan kedua-dua saluran, dan membuang pendua hanya jika tiba dalam 48 jam [RASMI, S2]. Tanpa ID sepadan, satu jualan boleh dikira dua dan ROAS nampak cantik palsu.
### 6. Tukar domain = uji semula semuanya sebelum trafik masuk.
Buat: satu pembelian sebenar setiap pakej oleh Asyraf atau orang yang dia lantik, DAN Test Events; semak Pixel, Purchase, tarikh, pakej, butang bayar dan ayat risiko di phone. Kenapa: link seeding Januari kini ke blueprintmrmaza.com, sedangkan CTA organik ke tradelikemrmaza.com. Pada November, page utama masih papar tarikh webinar lama semasa iklan berjalan [DATA SENDIRI].
### 7. Nilai setiap fasa ikut tugasnya.
- Seeding (video views): retensi, kos setiap tontonan bermakna, save dan share. Jangan bunuh kerana tiada jualan.
- Buzz (retarget penonton dan pelawat): kos setiap pelawat LP, kadar daftar.
- Launching (sales): kos setiap purchase dan ROAS.
- Kenapa: Disember, kempen bernama "seeding" guna objektif sales dan teks jualan, jadi tugasnya bercampur [DATA SENDIRI]. Kira penonton unik, bukan jumlah views, sebelum mengira peratus daftar.
### 8. Sedikit kempen, cukup data.
Buat untuk fasa jualan: satu prospecting dan satu retargeting. Maksimum ad set = bajet seminggu ÷ (kos setiap hasil × 50). Kenapa: formula ini daripada Meta, yang mendakwa ad set bawah kira-kira 50 conversion seminggu lebih mahal sekitar 28% setiap purchase; sampel tidak didedahkan [LAPORAN, S9]. Sekitar 40 kempen kecil kita pada November bersaing sesama sendiri [DATA SENDIRI].
### 9. Uji SUDUT, bukan warna.
Buat: setiap iklan ada kod sudut (masalah, teknik, bantahan, noob vs pro, bukti proses). Dalam fasa jualan, mula 8 hingga 12 iklan, tambah 2 hingga 3 setiap pusingan. Seeding boleh lebih banyak kerana tugasnya pendedahan. Kenapa: 61 iklan dalam satu ad set menyebabkan kebanyakannya tak dapat belanja cukup untuk dinilai [DATA SENDIRI]. Bilangan 8 hingga 12 ialah [PENDAPAT].
### 10. Teks iklan: cakap tentang TOPIK, bukan keadaan penonton.
Buat: "Kenapa ramai trader buy dekat support, tapi tetap kena SL?" Jangan: "Kau dah blow akaun?", "Sampai bila nak trade 0.01?". Kenapa: iklan yang menyiratkan masalah kewangan penonton berisiko di bawah polisi Personal Attributes; teks penuh polisi itu belum dibaca semula hari ini. Hook gaya "korang floating?" untuk organik mesti ditulis semula untuk iklan.
### 11. Tiada angka pips, profit, testimoni pendapatan atau "jamin".
Buat: ikut "Versi IKLAN Meta" dalam engine/mt5/README.md. Formula hook ANGKA dalam hook-story.md untuk organik; dalam iklan, angka hanya untuk langkah ("3 semakan", "1 candle"). Video "100 pips" yang Asyraf pilih pada 27 Dis: jangan pasang atau buang sendiri, bawa kepada dia dengan risiko polisi. Kenapa: 16 iklan seeding Disember disapproved, termasuk penyumbang purchase terbesar. Iklan "tengok result profit" juga ditolak [DATA SENDIRI]. Sebab setiap satu perlu dibaca dalam Account Quality, jangan diteka.
### 12. Setiap iklan bawa ayat risiko, dalam video DAN teks utama.
"Pendidikan sahaja. Bukan nasihat kewangan. Trading berisiko tinggi, kau boleh hilang modal." Chart rekaan berlabel SIMULASI. Umur sasaran 18 ke atas (peraturan dalaman kita).
### 13. Tiada desakan palsu.
"LAST 15 SEAT" atau "harga naik" hanya jika kuota dan tarikh itu benar dan sama di iklan, LP dan WhatsApp. 
### 14. Kumpul perubahan, buat sekali.
Buat: senaraikan semua ubahan, minta satu OK, laksana serentak, catat dalam log. Kecuali isu polisi, link rosak atau LP salah: lapor segera. Kenapa: Meta kata setiap ubahan memulakan semula pembelajaran [LAPORAN, S9].
### 15. Iklan ditolak: jangan terbit semula salinan sama.
Baca sebab, betulkan video, teks DAN LP, kemudian rayu atau bina versi baru. Jangan guna akaun, domain atau ayat samaran untuk mengelak semakan Meta. Akaun yang disekat boleh mematikan semua kempen.
## 3. Senarai semak sebelum hantar (semua mesti YA)
1. Adakah tarikh, pakej dan nama webinar sama di video, teks dan LP?
2. Adakah link dibuka di phone dan butang bayar berfungsi?
3. Adakah satu bayaran ujian menghasilkan tepat SATU Purchase dengan nilai betul?
4. Adakah hook bebas daripada tuduhan tentang keadaan penonton?
5. Adakah bahan bebas daripada pips, profit, testimoni pendapatan dan "jamin"?
6. Adakah ayat risiko dan label SIMULASI boleh dibaca di phone?
7. Adakah bahan webinar bebas daripada broker, link IB dan ajakan deposit?
8. Jika IB atau Indonesia: adakah Asyraf sudah sahkan skop secara bertulis?
9. Adakah objektif, audiens dan ukuran sepadan dengan fasa, dan pembeli dikecualikan?
10. Adakah Asyraf sudah beri OK khusus untuk iklan dan bajet ini?
## 4. Kesilapan yang data kita sendiri tunjuk (Nov hingga Dis 2026)
- Satu kreatif dipakai dalam 18 kempen dan makan lebih separuh belanja November.
- Salinan pemenang (HS_IC_005 Copy) dalam ad set sama: belanja besar, purchase sangat sedikit. Menang di satu tempat tidak bermakna menang di tempat lain.
- CPM murah menipu: 1K_PERFORM dapat trafik murah yang kurang membeli.
- Reels dan IG makan kira-kira separuh belanja tetapi bawa kurang 1/5 purchase; Facebook feed, in-stream dan stories lebih 4/5 (tetingkap 14 hari, Nov). Uji semula untuk video MT5, jangan anggap kekal.
- Retargeting Disember lebih mahal setiap purchase daripada seeding; banyak teksnya sama dengan seeding (kemungkinan punca, belum diuji).
- Kadar beli LP jatuh selepas harga naik 22 Dis. Semak tawaran dan LP dahulu, bukan terus tukar iklan.
- Ayat risiko dan "LAST SEAT" ditegur setiap minggu tetapi lambat dibetulkan. Teguran tanpa pemilik dan tarikh tidak jalan.
## 5. Contoh kerja: iklan retarget webinar 20 hingga 22 Jan
**Biasa (jangan hantar):** "Dah banyak kali loss? Rahsia grow profit konsisten! LAST 15 SEAT. Join sekarang." Masalah: menuduh penonton, janji profit, kuota tak disahkan, tak beritahu apa yang diajar.

**Terbaik (draf, belum diluluskan untuk siaran):**
- Kod: BUZZ | bantahan | ikut-signal | v1. Audiens: penonton video seeding dan pelawat LP, tolak pembeli.
- 3 saat pertama (suara dan skrin): "Ini sebab Maza tak ajar korang ikut signal."
- Isi: chart MT5 skrin penuh berlabel SIMULASI. "Signal bagitahu kau bila nak tekan. Dia tak ajar kenapa. Dalam kelas, Maza tunjuk cara baca chart, dan macam mana kau rancang keluar sebelum masuk."
- Teks utama: "Tiga hari belajar cara baca chart gold dengan Maza. Webinar Blueprint Top Trader, 20, 21 dan 22 Januari 2027. Pendidikan sahaja. Bukan nasihat kewangan. Trading berisiko tinggi, kau boleh hilang modal."
- Butang: Learn More, ke LP yang sudah lulus ujian Purchase.
- Hipotesis: sudut bantahan menaikkan kadar daftar berbanding sudut teknik. Dinilai melalui kos setiap pendaftaran, bukan CTR.
- Sebelum guna: Asyraf sahkan "live" dan isi kelas memang tepat.
## 6. Ukuran prestasi dan ambang tindakan
Angka mula dalaman, bukan standard Meta. Kemas kini selepas webinar Januari. Semua tindakan ialah CADANGAN kepada Asyraf.

| Ukuran | Ambang | Tindakan |
|---|---|---|
| ROAS sales | Sasaran 1.5 | Had kos setiap purchase = purata nilai jualan ÷ 1.5. Kira semula bila harga atau campuran pakej berubah |
| Pemenang | 3 purchase ke atas, kos bawah had | Kekalkan; tambah bajet hanya dengan OK |
| Calon henti | Belanja 2x had kos tanpa purchase | Cadang pause; semak link dan LP dahulu |
| Kos setiap purchase | Naik lebih 30% seminggu | Banding CTR, kos pelawat LP dan kadar beli untuk cari punca |
| CTR turun, frequency rendah | 2 semakan berturut | Hook letih atau lemah: ganti sudut |
| CTR elok, kadar beli LP turun 30% | 1 minggu | Masalah LP, harga atau bayaran, bukan iklan |
| InitiateCheckout lebih daripada LPV | Bila-bila | Pixel rosak: jangan optimasi guna event itu |
| Purchase Meta lawan bayaran sebenar | Beza lebih 10% | Semak deduplikasi dan atribusi |
| Skip 3 saat; save + share | Atas 50%; bawah 2% reach | Tulis semula hook atau nilai video |
| Iklan ditolak | 1 | Lapor hari sama. 3 seminggu: berhenti tambah iklan, audit semua teks |

Jangan buat kesimpulan daripada satu hari data atau 1 hingga 2 purchase. Angka duit hanya dalam mesej kepada Asyraf.
Untuk tempoh tanpa keputusan, ikut arahan-ceo.md.
## 7. Sumber (dibaca 1 Jan 2027; sebahagian ialah salinan simpanan)
- S1 https://transparency.meta.com/policies/ad-standards/deceptive-content/prohibited-financial-products-and-services/
- S2 https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events.md
- S3 https://www.sc.com.my/resources/media/media-release/sc-issues-revised-guidelines-on-advertising-for-capital-market-products-and-related-services
- S4 https://www.imoney.my/articles/finfluencers-advertising-rules
- S5 https://pasal.id/peraturan/uu/uu-no-10-tahun-2011/pasal-49
- S6 https://www.hukumonline.com/berita/a/bappebti-hentikan-seminar-pbk-tak-berizin-lt5d36ba43ce693/
- S7 https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/BAST-PALN.aspx
- S8 https://market.bisnis.com/read/20260921/94/2005827/aspebtindo-tunggu-sosialisasi-dua-aturan-pojk-soal-icomex-bmks
- S9 https://ppc.land/meta-says-ad-sets-under-50-weekly-conversions-cost-28-more-per-purchase/
- Data sendiri: strategi/iklan-2026-11-21.md hingga iklan-2026-12-25.md, arahan-ceo.md, engine/mt5/README.md.

Ini bukan nasihat undang-undang; keputusan IB dan Indonesia perlu disemak peguam atau regulator.
**Semak semula:** 25 Jan 2027 (selepas webinar), kemudian setiap 3 bulan. Segera jika Meta menolak iklan atau peraturan OJK, Bappebti atau SC berubah.
