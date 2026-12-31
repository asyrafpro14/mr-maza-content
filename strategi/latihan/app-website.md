# Playbook: App, Website, Indicator dan Sistem

## 1. Siapa guna
Imran, Faris, Luqman, Tizam (manusia), Naim, Hafiz, Irfan. Untuk semua brand Asyraf.
Baca sebelum setiap kerja. Label: **[Sumber n]** = bahagian 7. **[Data sendiri]** = log atau laporan kita. **[Pengamal]** = pendapat, boleh diuji.
arahan-ceo.md, SOP trading dan pematuhan sentiasa menang. Playbook ini tidak meluluskan belanja, iklan, mesej keluar, pemasangan atau teknik trading baru.

## 2. Peraturan kerja (ikut kesan)
1. **Uji satu pembelian sebenar, hujung ke hujung, sebelum trafik masuk.** Buat: Asyraf atau orang yang dia lantik bayar sendiri, kemudian semak order, email, WhatsApp, link channel dan page terima kasih bagi SETIAP pakej. Simulasi bukan ganti. Kenapa: session expired, jumlah pakej salah dan Apple Pay gagal, semuanya muncul pada page yang nampak siap. [Data sendiri, 31 Dis]
2. **Buang geseran checkout.** Buat: tanya hanya apa yang perlu untuk hantar akses: nama, email, telefon. Tambah satu kotak izin WhatsApp yang berasingan dan tidak ditanda awal. Webinar tak dihantar pos, jadi uji checkout tanpa alamat dan negeri. Tunjuk jumlah akhir dari awal, tak paksa buat akaun, letak FPX/DuitNow/kad berhampiran butang bayar. Kenapa: antara sebab orang US tinggalkan checkout ialah kos tambahan (40%), tak percaya beri maklumat kad (19%), kena buat akaun (18%), checkout panjang (17%) dan ralat laman (17%). Unggulnya 7 hingga 8 medan. Ini data US, guna sebagai arah sahaja. [Sumber 1]
3. **Satu punca harga dan pakej.** Buat: server kira harga. Kad pakej, borang, butang Apple Pay/Link, email dan pixel semua ikut pakej yang dipilih. Tukar pakej tiga kali laju-laju, kemudian semak jumlah. Kenapa: butang bayar pantas kita pernah kekal pada harga VIP walaupun pakej ditukar. [Data sendiri, 31 Dis]
4. **Page checkout jangan masuk cache. Wallet mesti tahan alamat Malaysia.** Buat: kecualikan cart, checkout dan setiap page funnel yang ada borang bayar daripada LiteSpeed. Uji nama negeri "PENANG", "Pulau Pinang" dan kosong. Pastikan HTTPS dan domain diaktifkan di Stripe. Kenapa: dua ralat kita datang dari cache dan nama negeri. Dokumen WooCommerce mengesahkan wallet di sesetengah negara tak hantar kod negeri, dan ada filter `wc_stripe_express_checkout_normalize_address` untuk isi. Uji filter itu di salinan laman dahulu; skrip sedia ada kekal sehingga lulus dan Asyraf OK. [Data sendiri; Sumber 2]
5. **Phone dahulu, dan ukur kelajuan pada pengguna sebenar.** Sasaran pada persentil 75, phone dikira berasingan: LCP 2.5 s, INP 200 ms, CLS 0.1 atau kurang. [Sumber 3] Kenapa: Vodafone uji dua page yang rupanya sama; LCP 31% lebih baik beri 8% lebih jualan. Itu hasil mereka, bukan janji untuk kita. [Sumber 4]
6. **Baiki laju ikut urutan: server, penemuan gambar, baru saiz fail.** Buat: cache dan CDN untuk page bukan checkout. Gambar hero guna `<img>` biasa dengan `fetchpriority="high"`, bukan background CSS dan bukan lazy. Letak width dan height. Font maksimum 2 keluarga. Video hanya dimuat bila ditekan. Kenapa: pada laman yang LCP teruk, masa server dan lewat mula muat gambar memakan masa jauh lebih banyak daripada muat turun gambar itu sendiri. [Sumber 5]
7. **Premium = khusus, bukan banyak hiasan.** Kajian lama: 46.1% orang sebut rupa sebagai sebab percaya laman; isi yang sama dengan rupa lebih kemas dinilai lebih dipercayai dalam 19 daripada 21 kes. Tanggapan rupa boleh terbentuk sekitar 50 ms. [Sumber 6, ulasan ringkas] Ujian templat: tutup logo, letak nama akademi lain. Kalau page masih masuk akal, ia templat dan belum siap. [Pengamal]

| Bahagian | Nampak templat | Nampak premium |
|---|---|---|
| Idea | Hero, 3 kad ikon, testimoni, harga | Satu cerita satu trade dari atas ke bawah: arah betul, SL kena, kenapa, apa SOP ajar |
| Tajuk | Boleh dipakai siapa-siapa | Ayat yang hanya Maza boleh cakap, satu situasi trader yang tepat |
| Gambar | Stok, muka AI, render 3D | Foto WTT, kelas dan pentas sebenar, warna diseragamkan, crop berani |
| Chart | Garis hijau hiasan, dalam mockup phone | Gaya MT5 latar putih, candle biru merah, skala harga, label SIMULASI, lebar penuh |
| Huruf | Semua tebal, 6 saiz rawak | Anton untuk nombor dan tajuk pendek, font ayat ikut website semasa brand itu (jangan campur dua). 4 hingga 5 saiz tetap, beza besar yang jelas |
| Warna | Gradient dan glow merata | Biru jenama sebagai dasar, putih untuk bacaan. Emas hanya pada tindakan dan satu detail |
| Ruang | Semua blok sama tinggi dan sama kad | Jarak ikut skala tetap (contoh 8, 16, 24, 48, 88). Ritma padat dan lapang berselang |
| Bukti | "Beribu student berjaya" | Nama pertandingan, tarikh, gambar dan link pengesahan, sebelah dakwaan itu |
| Gerakan | Semua benda fade masuk | Satu gerakan yang mengajar (candle terbentuk, SL kena). Hidup juga bila reduced motion |
| Keadaan | Hanya reka bentuk gembira | Ralat, loading, kosong, pakej dipilih dan dah tamat semua direka, dalam bahasa Maza |

8. **Naik taraf kemasan, jangan buang struktur yang berkesan.** Buat: minta satu contoh rujukan, kekalkan susunan page yang Asyraf dah biasa, kemudian tukar satu lapisan sahaja (foto, huruf, chart atau tajuk) dan tunjuk sebelum/selepas pada phone. Kenapa: beberapa versi baru dibuat pada 31 Dis, dia tetap pilih struktur lama. [Data sendiri, maza-ai.md]
9. **Skrin pertama jawab empat soalan tanpa scroll.** Untuk siapa, dapat apa, bila, tekan mana. Satu butang utama. Selepas itu: masalah, bukti, isi tiga malam, pakej, FAQ, risiko, checkout. Butang melekat di bawah, tapi sorok bila borang kelihatan. [Pengamal]
10. **Janji iklan mesti sama dengan page, dan setiap dakwaan ada bukti.** Buat: tarikh, pakej dan hook sama. Tiada angka untung, kiraan masa palsu, "last seat" atau "paling ramai ambil" tanpa data. Ayat risiko boleh dibaca, bukan disorok. Kenapa: page utama pernah papar tarikh webinar lama semasa iklan berjalan, dan ada tajuk angka untung. [Data sendiri, 22 Nov]
11. **Ukur dengan betul sebelum buat kesimpulan.** Buat: ViewContent bila page dibuka; InitiateCheckout bila orang masuk checkout (tekan pakej atau mula isi borang); Purchase hanya untuk order yang dibayar, dengan value dan MYR. Kalau pixel dan server sama-sama hantar, guna event_id yang sama. Refresh page terima kasih tak boleh kira dua kali. Kenapa: Meta takrif InitiateCheckout sebagai masuk aliran checkout, dan padanan event_id berlaku dalam 48 jam. IC kita pernah melebihi landing page view. [Sumber 7, 8; Data sendiri, 25 Dis]
12. **Pine Script v6: signal yang dah keluar tak boleh berubah.** [Sumber 9]
    1. Sahkan signal dengan `barstate.isconfirmed`, alert sekali bila bar tutup.
    2. Timeframe lebih tinggi: `request.security(syminfo.tickerid, tf, x[1], lookahead = barmerge.lookahead_on)`. `[1]` dan `lookahead_on` mesti berpasangan; buang `[1]` bermaksud sejarah nampak masa depan.
    3. Timeframe lebih rendah: `request.security_lower_tf()`.
    4. Zone yang dilukis ke belakang mesti tunjuk bar pengesahannya.
    5. Ujian: rakam 20 signal live, reload chart, bandingkan masa dan harga. Satu berubah = gagal. [Pengamal]
13. **MQL5: anggap broker akan tolak, dan terminal akan mati.**
    1. Kosongkan struct, normalkan harga dan lot, `OrderCheck` kemudian `OrderSend`, baca retcode setiap kali. OrderCheck lulus belum tentu order lulus. [Sumber 10]
    2. Lepas restart, baca semula posisi dari broker ikut magic number.
    3. 1 pip gold ialah satu input, disemak pada setiap broker (digit 2 atau 3).
    4. Wajib ada had spread, had rugi harian dan suis henti. [Pengamal]
    5. Uji dengan real ticks, tahan bahagian terakhir data untuk forward test, kemudian demo. Forward jauh lebih teruk = parameter terlalu ikut sejarah. [Sumber 11] Keputusan ujian bukan janji untung.
14. **Automasi: sahkan hasil, bukan status "berjaya".** Buat: setiap kerja ada kunci unik, had cubaan, log dan amaran. Sebelum ulang, tanya platform sama ada benda itu dah keluar. Jika tak boleh disemak, tulis "tak disahkan". Pantau had pelan, kredit dan storan sebelum penuh. Kenapa: Reel pernah gagal selepas fail lulus semakan; had Metricool menghentikan semua post TikTok sehari; storan Pages hampir penuh. [Data sendiri, 26 hingga 28 Dis]
15. **Keselamatan ialah sebahagian daripada "siap".** [Pengamal] Buat: kunci API di server sahaja, tak pernah dalam HTML, app, EA atau repo. Akses app disemak di server, bukan disorok dengan CSS atau kod sama untuk semua. Setiap orang ada akaun sendiri, 2FA, hak minimum. Backup dan cara undur sebelum ubah WordPress. Kumpul data client seminimum mungkin. Repo ini AWAM.

## 3. Senarai semak sebelum hantar (ya/tidak)
1. Beli sebenar setiap pakej berjaya sampai akses diterima?
2. Dibuka dari link iklan dalam browser Instagram, Facebook dan TikTok, pada iPhone dan Android sebenar?
3. Jumlah betul selepas tukar pakej, termasuk butang wallet?
4. LCP, INP dan CLS lulus pada phone (atau ditulis "belum ada data pengguna")?
5. Tarikh, pakej, link dan nama brand sama di iklan, page, email dan WhatsApp?
6. Lulus ujian templat: tukar logo, page jadi tak masuk akal?
7. Semua foto, rekod dan testimoni sebenar, ada izin dan bukti?
8. Tiada janji untung, em dash, kunci, data client atau konsep khas FTC?
9. Pine/EA: ujian reload, restart dan order ditolak semuanya lulus?
10. Maza AI beri 9/10 dari screenshot phone, dan cara undur sudah sedia?

## 4. Kesilapan yang data kita sendiri tunjuk
- Buat lima versi website dalam satu pagi tanpa satu rujukan yang dipersetujui. Akhirnya struktur lama juga dipilih.
- Page dipanggil siap, tetapi log 31 Dis belum menunjukkan bayaran sebenar yang berjaya selepas pembetulan.
- Gambar e-book lazy dengan bayang keluar kosong pada iPhone sebenar, walaupun page dah disemak.
- Link iklan menuju page 403 pada browser Asyraf; 16 iklan terpaksa ditukar link.
- Kadar beli page jatuh dalam 3 hari selepas pakej berubah. Pixel IC yang salah buat punca lebih susah dicari.
- Zone buy pernah keluar tanpa fresh engulf. Asyraf tolak. Indicator mesti ikut SOP, bukan banyakkan signal.

## 5. Contoh kerja: page Webinar Blueprint Top Trader
**Biasa.** Hero gelap dengan glow emas: "Kuasai Trading Bersama Mentor Terbaik". Tiga kad ikon: Ilmu, Strategi, Komuniti. Chart hijau hiasan. Butang "Daftar Sekarang" enam kali. Borang minta alamat penuh. Boleh jadi page sesiapa.

**Terbaik.** Susunan lama dikekalkan, kemasan dinaikkan:
- Hero: foto Maza sedang fokus di WTT, crop dekat. Tajuk: "Arah dah betul. Kenapa SL yang kena dulu?" Bawahnya: "Tiga hari belajar dengan Maza. 20, 21, 22 Januari, [masa disahkan Asyraf]." Satu butang: "Pilih tiket".
- Skrin kedua: chart gaya MT5 lebar penuh, label SIMULASI. Candle terbentuk, SL kena, baru harga jalan. Satu ayat: "Market tak salah. Entry kau awal." Firdaus semak struktur dahulu.
- Bukti: "No. 3 World Trading Tournament Sarawak 2026", foto pentas dan link pengumuman. Bawahnya: "Rekod lampau bukan jaminan keputusan kau."
- Isi: nombor besar 20, 21, 22 menjadi grafik utama. Tiada ikon.
- Pakej: beza setiap tiket boleh difahami dalam satu baris. Pakej dipilih nampak jelas dan jumlah terus ikut.
- Checkout: tiga medan dan satu kotak izin WhatsApp jika ujian gateway lulus. Ralat ditulis: "Nombor phone ni tak cukup digit. Cuba semak balik."
- Penutup: "Pendidikan sahaja, bukan nasihat kewangan. Trading ada risiko, kau boleh rugi modal."
Kenapa menang: tukar nama Maza kepada orang lain, page ini terus rosak. Itulah tanda ia bukan templat.

**Brand lain:** salin sistem (checkout, pixel, ujian), jangan salin rupa. Brand pasaran Indonesia guna Bahasa Indonesia. El Zahra guna gambar dan aliran umrah, tiada elemen trading.

## 6. Ukuran prestasi dan ambang tindakan
Ambang tanpa sumber ialah cadangan dalaman. Semak selepas satu kempen penuh.

| Ukuran | Sasaran | Tindakan |
|---|---|---|
| LCP / INP / CLS phone, p75 | 2.5 s / 200 ms / 0.1 | Lepas had: baiki sebelum tambah elemen baru |
| Order dibayar yang terima akses | 100% | Satu gagal: siasat hari sama |
| Purchase pixel berbanding order sebenar | Beza bawah 10% | Lebih: jangan guna pixel untuk keputusan |
| InitiateCheckout berbanding LPV | IC mesti lebih rendah | Sama atau lebih: event salah |
| Kadar beli page | Banding dengan garis asas sendiri | Jatuh 30% selama 3 hari: semak checkout, pakej, kemudian iklan |
| Signal Pine berubah selepas reload | 0 | Satu: tarik balik versi |
| EA: order ditolak tanpa log | 0 | Satu: henti di demo dan baiki |
| Automasi gagal tanpa amaran | 0 | Satu: tambah semakan hasil |

Trafik kecil: jangan isytihar pemenang A/B dari beberapa pembelian. Tukar satu perkara, catat tarikh, tunggu data cukup.

## 7. Sumber (dibaca 1 Jan 2027) dan semakan semula
1. Baymard: https://baymard.com/blog/cart-abandonment-rate
2. WooCommerce Stripe: https://woocommerce.com/document/stripe/setup-and-configuration/express-checkouts
3. Google, Web Vitals: https://web.dev/articles/vitals
4. Vodafone: https://web.dev/case-studies/vodafone
5. Google, salah faham LCP: https://web.dev/blog/common-misconceptions-lcp
6. Ulasan kredibiliti web: https://pmc.ncbi.nlm.nih.gov/articles/PMC4863498/
7. Meta Pixel: https://developers.facebook.com/documentation/meta-pixel/reference.md
8. Meta, dedup: https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events.md
9. TradingView, repainting: https://www.tradingview.com/pine-script-docs/concepts/repainting/
10. MQL5, OrderCheck: https://www.mql5.com/en/book/automation/experts/experts_ordercheck
11. MetaTrader 5, optimization: https://www.metatrader5.com/en/terminal/help/algotrading/strategy_optimization.md
Data sendiri: logs 26 hingga 31 Dis 2026, iklan-2026-11-22.md, iklan-2026-12-25.md, maza-ai.md.
Semak semula: 25 Jan 2027 selepas webinar, kemudian setiap 3 bulan atau bila Asyraf tolak kerja.
