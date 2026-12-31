# Enjin gaya MT5 (WAJIB untuk semua video Mr Maza mulai 27 Dis 2026)

Asyraf, 26 Dis 2026: chart mesti rupa MT5 phone sebenar (dia bagi screenshot chart dia sendiri), nampak entry, SL kena, dan sebabnya, "baru orang boleh relate". Dia lulus rupa ni ("perfect, ngam") dan suruh semua video IG dan TikTok lepas ni ikut konsep ni.

## Yang tak boleh ubah
- Latar putih, candle biru gelap dan merah, volume, garisan bid/ask, bar SELL/BUY, menu bawah. Chart penuh skrin, BUKAN mockup telefon. Tiada 3D.
- Candle bergerak live, position line dengan profit bergerak, SL kena (skrin merah, "SL -25 pips"), entry betul sampai TP (skrin hijau, "+50 pips").
- Tulisan kecil "Chart contoh (simulasi), untuk pendidikan" WAJIB kekal kalau candle direka. Kalau guna candle dari screenshot Asyraf, tulis "Harga sebenar <tarikh>. Entry contoh, untuk pendidikan".
- Setiap video mesti buat trader rasa WAJIB SAVE: hujung video ada kotak 3 langkah atas chart.
- CTA hujung (suara + skrin): save, like, share, tag kawan (ayat tag ikut isi video), kemudian link di bio, 7 ebook + 7 e-video percuma.
- Entry/SL/TP dibenarkan HANYA sebagai contoh pada chart simulasi atau chart lepas. Jangan sekali-kali jadi signal, ramalan harga sekarang, atau janji untung.

## Bentuk cerita (45 hingga 53 s)
1. 0 hingga 5 s: situasi sakit + soalan, chart dah bergerak dari frame 0.
2. Apa ramai orang buat > SL kena.
3. Kenapa (tunjuk atas chart yang sama).
4. Tempat masuk yang betul (punca breakout) > TP.
5. 3 langkah untuk save > CTA.
Struktur SRR/RSS ikut `engine/srr/README.md` tepat. Bahasa ikut `strategi/bahasa-skrip.md`. Setiap skrip dalam batch buka dengan ayat berbeza.

## Fail
- `m.py` asas lukisan, `ui.py` toolbar + bar bawah (ayat bawah ikut env `MT5_TARIKH`, tarikh siaran), `eng.py` frame, posisi, panel 3 langkah, CTA, caption.
- `batch1.py` 4 cerita contoh (SRR buy, double top, 2 engulfing, trendline). SALIN corak ini: `Gen` jana candle dengan had lo/hi, `cross()` cari saat harga kena level, `P` = (masa, kedudukan candle), `pos` = posisi, `under`/`over` = label, `CAP` = caption ikut masa perkataan.
- `dua_trader.py` cerita 2 trader (contoh format perbandingan A lawan B).
- `render.py` semak frame dan render (`gambar` = gambar sahaja, `suara` = masukkan suara kemudian). `sandbox_suara.sh` cantum suara jadi satu MP3. `masa15.py` ambil masa perkataan dari transkrip.
- `kilang.py` + `naskhah15.py` (atau naskhah lain melalui env `NASKHAH`, contoh `batch2.py` = `naskhah2.py`, overlay `dz` = kotak demand/supply zone, `midr` = label RETEST): kilang video SRR/RSS (tulis skrip sahaja, chart dan label dijana sendiri). `semak.py` contact sheet.

## Aliran satu batch
1. Skrip, semakan Firdaus (`strategi/semakan-srr.md`, tetapi ikut had di atas untuk SL/TP dan CTA).
2. Suara: `creative_generate_speech` SATU panggilan setiap skrip, eleven_v4, voice_id `89udcnkwuOGIua9TeWUe` (Maza 01, suara rasmi sejak 26 Dis 2026), generations_count 1, flow yang sama. Lebih kurang 360 kredit setiap video.
3. `creative_execute_sandbox` dengan inputs node setiap skrip (filename w0.mp3, w1.mp3 ...) dan kandungan `sandbox_suara.sh`. Catat durasi. Hasil: satu `suara_batch.mp3` di flow.
4. `creative_transcribe_audio` pada node itu, kemudian `creative_get_flow_run_status` dengan `_save_result_to_file: true`. Had 600 perkataan setiap transkrip: pecah audio panjang dahulu.
5. Fail audio: minta Asyraf download `suara_batch.mp3` dari flow dan attach dalam chat. JANGAN pindahkan audio keluar sebagai teks berkod melalui output sandbox: itu melepasi sekatan rangkaian dan ditolak oleh auto mode (27 Dis 2026). Penyelesaian kekal: Asyraf benarkan domain ElevenLabs dalam Network access. Sementara tunggu, render `gambar` dahulu.
6. Tulis `batchN.py`, `python3 render.py sheet batchN n t1 t2 ...`, LIHAT, betulkan label bertindih atau terpotong.
7. `MT5_TARIKH=<tarikh siaran> python3 render.py video batchN <suara_batch.mp3> /tmp/mt5/durasi.json`.
8. Salin ke `docs/videos/<slug>.mp4`, tambah ke queue (gaya `mt5`, status `sedia`).

## Versi IKLAN Meta (contoh `ads1.py`)
- Tiada angka pips, profit atau "untung". Label SL sahaja (`lab="KENA SL"`, `nopl=1`). Hook soalan umum, bukan tentang penonton ("Kau dah blow akaun?" tak boleh).
- `disc` = "Chart contoh. Trading berisiko, tiada jaminan keuntungan." Tiada butang palsu dalam video, guna teks + anak panah.
- Zon selamat: caption `cy=1200`, panel `py=930`, kad daftar dari `tkad`. CTA: save, share, kemudian daftar webinar (link iklan), bukan link di bio.
- Jangan letak video iklan dalam queue organik.
