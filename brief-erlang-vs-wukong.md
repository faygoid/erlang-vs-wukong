# BRIEF PROYEK: Erlang Shen vs Sun Wukong (3D Scroll Website)

## Referensi (video Everest)
- Scroll menggerakkan kamera terbang sinematik di dunia 3D, bisa maju dan mundur.
- Dibagi per bab, dengan panel teks di samping/bawah dan indikator progres.
- Suasana berubah tiap bab (siang, senja, malam), ada awan dan kabut.

## Alur bab (Journey to the West, bab 6)
1. Gunung Huaguo dikepung; Erlang Shen tiba (third-person, wajahnya terlihat).
2. Berhadapan: kamera masuk ke mata Erlang (POV).
3. Duel senjata: tombak bermata tiga vs Ruyi Jingu Bang.
4. Wujud raksasa.
5. Kejar-kejaran transformasi: pipit vs elang, ikan vs kormoran, ular vs bangau.
6. Wukong menjadi kuil; ekornya jadi tiang bendera.
7. Gelang Laozi jatuh, anjing Xiaotian menggigit, Wukong tertangkap.

## ATURAN UNTUK SEMUA AGEN
- DILARANG membuat karakter atau hewan dari primitive (CylinderGeometry, SphereGeometry, BoxGeometry, CapsuleGeometry).
- Karakter WAJIB dimuat dari file `.glb` (skinned mesh + skeleton) via `GLTFLoader` dan `AnimationMixer`.
- Jika file model belum ada, BERHENTI dan laporkan. Jangan membuat pengganti.
- Jangan memakai aset dari game mana pun.

## Stack
Vite, Three.js, GSAP ScrollTrigger. Deploy ke GitHub Pages.

## Pembagian kerja (branch terpisah)
- **Muse 1 Kimberly** (`main`, review, merge): setup repo, `src/scroll/` (timeline 0–1, camera path `CatmullRomCurve3`), UI bab, deploy.
- **Muse 2** (`feat/world`): `src/world/`: terrain heightmap, gunung, kuil, awan, kabut, pergantian langit per bab.
- **Muse 3** (`feat/characters`): `src/characters/`: loader GLB, animasi sinkron dengan progres scroll (`mixer.setTime`), partikel benturan senjata.

Jangan mengedit folder milik agen lain. Setiap selesai, buat Pull Request disertai screenshot.

## Budget performa (Vivo V11 Pro)
- Total adegan maksimal 150 ribu triangle; karakter 30–40 ribu per model.
- Tekstur 1K; karakter utama boleh 2K. Kompresi meshopt + KTX2.
- Total unduhan di bawah 20 MB; `pixelRatio` maksimal 1.5.
- Tanpa real-time shadow berat; bloom hanya jika tetap 30 fps.

## Prompt model karakter (untuk generator 3D AI)
**Erlang Shen**
> Full body Chinese deity Erlang Shen from Journey to the West, handsome noble face, vertical third eye on forehead, three-peaked phoenix crown, pale goose-yellow robe over silver-gold armor, jade belt, golden boots, realistic human proportions, visible neck, five normal-length fingers, A-pose, no weapon, plain background, PBR

**Sun Wukong**
> Full body Monkey King Sun Wukong from Journey to the West, expressive monkey face, golden chainmail, phoenix-feather cap, cloud-walking boots, long tail, visible neck, five normal-length fingers, A-pose, no weapon, no headband, plain background, PBR

Tombak, tongkat, dan anjing Xiaotian dibuat sebagai model terpisah. Simpan di `public/models/`.

## Cek kualitas sebelum lanjut
- [ ] Leher terlihat, jari normal, wajah jelas
- [ ] Sendi tidak sobek saat bergerak
- [ ] Lancar di Chrome HP
