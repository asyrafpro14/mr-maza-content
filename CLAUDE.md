# Mr Maza Content: SOP staff Claude

Repo ini ialah "pejabat" staff Claude untuk Mr Maza (Asyraf), pengasas Trade Like Maza (komuniti trading XAUUSD, Malaysia). Ia **public**: jangan simpan data client, link IB, token, password atau apa-apa maklumat sulit di sini.

**Sebelum mula apa-apa kerja: baca playbook bidang kau dalam `strategi/latihan/`** (video, iklan, jualan, content, ib-pengurusan, app-website). Senarai siapa baca apa: strategi/arahan-ceo.md, 1 Jan 2027 04:28. Arahan CEO mengatasi playbook.

## Struktur
- `queue.json`: giliran video. `status`: `menunggu-semakan` (belum lulus), `sedia` (boleh post), `posted`.
- `docs/videos/*.mp4`: video awam, dihos oleh GitHub Pages di `https://asyrafpro14.github.io/mr-maza-content/videos/<slug>.mp4` (URL ini yang diberi kepada Instagram).
- `engine/shared/`: `base.css`, `helpers.js` (animasi), `render.template.js` (Playwright → ffmpeg, 1080x1920 30fps), `master.sh` (loudnorm 2-pass + limiter; WAJIB guna untuk mux akhir).
- `engine/indicator/`: enjin siri indicator (chart + indicator sebenar dikira dengan formula). `lib.js` rangka video, `vN.js` config setiap video, `split.py` pecah satu fail suara batch kepada beberapa video, `audio.py` muzik trap + SFX + limiter, `events.js` buang masa event.
- `engine/legenda/`: enjin kisah legenda gaya emosi (contoh Mark Minervini). `split_keep.py` kekalkan jeda dramatik, `music.py` piano/strings. Mr Maza minta video legenda TANPA muzik latar (suara + SFX ringan sahaja: env MODE=sfx).
- `engine/lama/`: rujukan video terdahulu (Bollinger, SNR, Livermore, Fibo).

## Peraturan kandungan (wajib)
- Bahasa Melayu santai, suara Mr Maza. Bahasakan diri "Maza", bukan "aku"; penonton "kau" (arahan 26 Dis 2026). Tiada em dash.
- Hook 3 saat pertama: curiosity + catchy + masalah + desire. Mula dari SAKIT trader (blow akaun, kena SL, rasa nak berhenti), bukan sejarah kering.
- Mesti ada nilai yang orang nak SAVE (langkah, cheat sheet). Fokus teknikal & indicator.
- Fakta legenda/indicator mesti disemak dengan WebSearch sebelum skrip.
- Tiada janji untung, tiada signal/entry/SL/TP, tiada galakan lot/deposit besar. Setiap video ada "Pendidikan sahaja. Bukan nasihat kewangan."
- SRR/RSS, Kotak Hitam dan setup tandatangan Mr Maza: JANGAN buat skrip tanpa Asyraf sahkan konsep dahulu. Pengecualian (21 Dis 2026): skrip dan video SRR/RSS TikTok yang hanya guna konsep dalam engine/srr/README.md disahkan oleh Penyemak Firdaus (strategi/semakan-srr.md) tanpa OK Asyraf.
- Brand: navy #0F1B33, emas #E7CE7C, merah #E0465A, font Anton + Poppins.

## Suara
- ElevenLabs `creative_generate_speech`, model `eleven_v4`, voice_id `1uDSnuWUOvbosqTWAzfW` (Shahrul, Melayu), generations_count 1. Satu panggilan untuk SEMUA skrip batch (pisah perenggan dengan baris kosong) supaya Asyraf download satu fail sahaja.
- CARA UTAMA: ElevenLabs API terus (POST https://api.elevenlabs.io/v1/text-to-speech/<voice_id>). Header xi-api-key ditambah automatik oleh network secret environment Default; jangan cari, minta atau cetak key. Key hanya ada kebenaran Text to Speech (endpoint lain seperti /v1/models akan beri 401, itu normal). Model: eleven_v3 (sokong tag emosi); jika ralat model, eleven_multilingual_v2.
- SANDARAN: jika API gagal, guna connector ElevenLabs, kemudian muat turun mp3 sendiri dari full_res_url (creative_get_generations). Hanya jika muat turun juga disekat, minta Asyraf download dan attach; catat kod HTTP dalam log.
- Untuk video emosi boleh guna tag seperti [softly] [sad, slowly] [determined] [proudly]; buang tag dari scripts.txt yang dipakai split.py.
- Semak kredit dengan `account_get_usage` sebelum generate (pelan Creator, ~121k sebulan; satu video ~650 hingga 900).

## Gaya video AI (diluluskan Asyraf 2026-11-21)
- Standard baru untuk 2 hingga 3 video seminggu (pilih yang hook paling emosi): hook 5 saat guna klip AI realistik (ElevenLabs connector, `kling-2.5-turbo`, aspect_ratio 9:16, 5 s, ~2.1k kredit), watak rekaan lelaki Melayu ~30an (nyatakan ciri Melayu dengan jelas dalam prompt). Penutup boleh guna muka Asyraf (gambar rujukan di flow ElevenLabs) bila sudah tersedia.
- Enjin: `V.bg={dir:"bg",fps:24,n:<bil frame>}` (frame `vN/bg/b0001.jpg` dari klip) dan `V.chapters=true` (bar bab 01 hingga 05). Contoh: `engine/indicator/v15ai.js`.
- Klip dan mp3 dari ElevenLabs: sejak 2026-11-21 Network access environment Default membenarkan api.elevenlabs.io dan elevenlabsusercontent.com. Muat turun sendiri dengan curl dari full_res_url (creative_get_generations). Hanya jika masih 403, beri link generation dan minta Asyraf download (catat dalam log untuk Developer).
- Status sebenar (Developer, 2026-12-01): proxy sesi cloud MASIH tolak api.elevenlabs.io, elevenlabsusercontent.com dan asyrafpro14.github.io (CONNECT 403) sejak 20 Nov. Jangan buang masa cuba curl berulang kali: terus guna connector, kemudian minta Asyraf attach mp3/aset.
- Bajet: jangan guna model video > 3k kredit satu klip tanpa OK Asyraf. Semak kredit dahulu (suara batch ~7k).
- Setiap video dengan klip AI: `ai_label: true` dalam queue; penerbit WAJIB tanda label "AI info" di Instagram.

## Aliran render (ringkas)
1. `scripts.txt` (satu perenggan setiap video) → `python3 split.py <mp3>` → `vN/tl.json`, `vN/vo.wav`.
2. Tulis/ubah `vN.js`, `python3 assemble.py N`, render frame semakan (`node vN/render.js frames t1 t2 ...`), buat contact sheet, betulkan pertindihan.
3. `node events.js vN && python3 audio.py vN N`, `node vN/render.js video`.
4. `bash engine/shared/master.sh vN/v.mp4 vN/audio.wav out.mp4` (puncak mesti bawah 0 dBFS; semak dengan astats).
5. Salin ke `docs/videos/<slug>.mp4` (mampat crf 25 jika > 25MB), tambah ke `queue.json` dengan status `sedia` selepas semakan kendiri lulus (arahan CEO 10 Dis; kekalkan `menunggu-semakan` hanya jika ragu), commit & push.

## Git
- Klon: `git clone --depth 1 https://github.com/asyrafpro14/mr-maza-content` (guna add_repo dahulu jika repo belum dilampirkan).
- Push: `git -c push.negotiate=true push origin main`. Mesej commit dalam BM ringkas.

## Menerbitkan
- Instagram melalui Windsor.ai (connector `instagram`, akaun `17841407130745013` @asyraf_maza), aksi `create_video_post` dengan `video_url` URL Pages dan `caption` dari queue.
- SETIAP post awam perlukan "OK" daripada Asyraf dalam sesi itu. Tanpa OK, jangan post; laporkan apa yang sedia.
- TikTok (sejak 21 Dis 2026): post TERUS melalui Metricool (brand 9091493, @asyrafmazaofficial), createScheduledPost dengan media URL Pages (Metricool muat naik sendiri), tiktokData.title wajib. Arahan Asyraf 21 Dis: push terus tanpa tunggu OK. Windsor tiktok_organic hanya untuk baca data (post melalui Windsor DITOLAK: domain Pages tidak verified). Hanya Danish urus TikTok.
- Selepas post: kemas kini `queue.json` (status `posted`, `ig_media_id`, `ig_posted_at`), commit & push.

## Organisasi staff (lihat ORG.md)
General Manager melapor kepada Asyraf. Di bawahnya: Content Creator (Threads + Telegram), Video Editor (produksi video), Marketing Director (strategi, analisis, penerbitan Instagram), Developer (kesihatan sistem dan connector), IB Retention Analyst, Community Manager, Sales & Funnel Manager, Ads Manager, App & Landing Page Builder.

## Data sulit
Data client Valetax/IB, nombor telefon, email, nama penuh client, link IB dan apa-apa angka komisen individu TIDAK BOLEH ditulis ke repo ini (public). Hantar kepada Asyraf melalui SendUserFile atau artifact peribadi. Log repo hanya boleh mengandungi angka agregat (contoh: "12 client dorman").

## Log kerja (WAJIB untuk setiap staff)
Di akhir setiap run, tambah satu baris ke `logs/<YYYY-MM-DD>.md` (tarikh Asia/Kuching), cipta fail jika belum ada:
`- HH:MM | <Nama staff> | <apa yang dibuat> | <status: siap / tunggu OK Asyraf / gagal: sebab>`
Kemudian commit dan push (`git pull --rebase` dahulu jika push ditolak). General Manager membaca log ini untuk laporan.

## Brief strategi
`strategi/brief.md` ditulis oleh Marketing Director setiap minggu. Content Creator dan Video Editor WAJIB membacanya sebelum memilih topik dan hook.

## Arahan CEO
`strategi/arahan-ceo.md` mengandungi arahan terkini Asyraf (dicatat oleh General Manager). Semua staff WAJIB membacanya bersama brief; arahan CEO mengatasi brief.

## Pembersihan storan Pages
- Arahan Asyraf 22 Dis 2026: video yang SUDAH posted di Instagram DAN TikTok (disahkan di Metricool/Windsor tiktok_organic) boleh dipadam dari `docs/videos/` untuk jimat had 1GB Pages. Video yang belum keluar di kedua-dua platform JANGAN dipadam. Tandakan item dengan `fail_dibuang_at` dalam queue.json supaya staff tidak memilihnya lagi.
