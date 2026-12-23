# Enjin siri SRR/RSS (TikTok, Danish)

KONSEP BARU (Asyraf, 20 Dis 2026 23:43, default `SRR_THEME=dark`): background HITAM NEUTRAL (Asyraf 23 Dis 2026: background biru tua buat candle biru tenggelam; JANGAN letak tint biru pada background, cahaya atau grid), candle bullish BIRU dan bearish MERAH dikekalkan, aksen emas brand #E7CE7C, chart penuh skrin. TIADA pill "TRADE LIKE MAZA". Overlay bawah wajib (fungsi `footer()` dalam render.py): handle `@asyrafmazaofficial` lembut (alpha rendah, anti-curi) + pill emas "JOIN WEBINAR HUJUNG BULAN INI". Tiada 3D, tiada mockup telefon. Versi putih lama: `SRR_THEME=light`.

Video stok (IG lama) sebelum naik TikTok: `python3 tiktok_overlay.py <masuk.mp4> <keluar.mp4>` untuk tambah overlay bawah yang sama.

## Struktur SRR/RSS yang BETUL (disahkan Asyraf 20 Dis, "ni baru betul")
- RSS (sell): R PECAH dulu (harga buat high baru) > candle MOMENTUM SATU WARNA pecah S1 dan S2 (body close melepasi shadow) > kawasan support yang pecah = HARAM ENTRY ZONE (jangan masuk) > entry sell bila harga pullback ke PUNCA BREAKOUT, iaitu ENGULF FRESH di asal impulse (di atas).
- SRR (buy): S PECAH dulu > momentum satu warna pecah R1 dan R2 > resistance yang pecah = HARAM ENTRY ZONE > entry buy di punca breakout (di bawah).
- Trendline: pecah trendline hanya amaran; retest trendline = haram entry zone; entry tetap di punca breakout.
- Double top: top 2 pecah sikit atas top 1 (R pecah); neckline dan support bawahnya pecah dengan momentum; neckline = haram zone; zone sell di punca breakout top 2. Double bottom = SRR.
- KESILAPAN LAMA (jangan ulang): "harga buat resistance, pecah 2 support" tanpa R pecah dulu; entry di support/neckline/trendline yang pecah.
- Topik awam HANYA: SRR/RSS berdasarkan engulfing, trendline, chart pattern. JANGAN buat "accurate", Kotak Hitam, breakout-pullback SOP (eksklusif Fast Track Coaching).

## Fail
- `render.py`: kelas Frame (grid, candle, zone, garisan, tag, tajuk, caption).
- `batch.py`: penjanaan candle, pemasaan ayat ikut jeda suara (`times_for`), `build()` (frame > ffmpeg concat > mp4).
- `batch2.py`: 3 video versi betul (konfig `CFG_A/B/C`, senarai beat `BA2/BB2/BC2`, `make_draw`). Salin corak ini untuk video baru: data candle dengan `impulse()`, `set_low/set_high`, `floor_lows/cap_highs` supaya tahap R/S tepat.
- `cta.py` + `assets/cta_maza.mp3` + `append_cta.sh`: end card CTA wajib (arahan Asyraf 20 Dis): "Nak belajar daripada top 3 pemenang World Trading Tournament 2026 di Sarawak, dan juga nombor 1 leaderboard di platform MyFundFX? Klik link dekat bio, register sekarang, dan claim 7 ebook dan 7 e-video secara percuma."

## Aliran
1. Tulis skrip (satu perenggan setiap video), satu suara gabungan dengan `[long pause] [long pause] [long pause]` di antara skrip (ElevenLabs connector, eleven_v4, voice_id `NQWjxoF0WXfCkwUkwYjb` "Maza", generations_count 1).
2. Muat turun mp3 (atau minta Asyraf attach jika disekat), `python3 batch2.py <mp3>` (pecah ikut jeda > 2 s), semak contact sheet (`python3 batch2.py preview`).
3. `bash append_cta.sh <in> <out>` untuk setiap video, salin ke `docs/videos/<slug>.mp4`.

## Enjin v3 (WAJIB untuk batch baru, 23 Dis 2026): `srr3/`
Chart bergerak ikut suara, kamera zoom ke tempat yang disebut, label tajam, sari kata ikut perkataan, SFX ringan, CTA terus dipasang (jangan jalankan append_cta.sh).
1. `scripts.txt` satu skrip satu baris. Masa perkataan: ElevenLabs creative_transcribe_audio pada node suara dalam flow (0 kredit) beri masa tepat ~600 perkataan pertama (`seed_words.json`); `align.py <wav 16k mono>` padankan yang selebihnya (kemas kini SEG ikut jeda panjang). Ralat median ~0.1 s.
2. `naskhah.py`: setiap video = kind (engulf/dtop/flag/wedge/tline/nopull), seed, buy, hook, tajuk, dan (frasa disebut, arahan). `gen()` ada assert struktur RSS; SRR ialah cermin.
3. `SRR_CTA_OUT=/tmp/srr/cta python3 ../cta.py`, kemudian `SRR_VO=<mp3> python3 viral.py sheet N` dan `DETIK=1 ... sheet N` (semak detik TUNGGU SINI), Firdaus semak, baru `viral.py render N` (~35 s setiap video).
- Label TUNGGU SINI mesti DALAM kotak punca, tidak boleh dalam haram entry zone (punca 6 video ditolak pada semakan pertama).
