# Characters

Bagian Wazowski. `createCharacters({ scene, progressRef })` memuat `/models/erlang.glb`, `/models/wukong.glb`, dan `/models/xiaotian.glb` dengan GLTFLoader. AnimationMixer di-scrub mengikuti progres scroll 0-1. Partikel benturan senjata terbatas 240 titik dan muncul saat progres melewati titik benturan. Model yang belum ada menampilkan label persis `model belum tersedia`. Tidak ada karakter primitif silinder, bola, atau kotak.

Panggil `update(delta)` tiap frame dan `dispose()` saat komponen dilepas.

Budget brief: total adegan maksimal 150 ribu triangle, karakter 30-40 ribu per model, tekstur 1K (utama boleh 2K), meshopt + KTX2, unduhan di bawah 20 MB, pixelRatio maksimal 1.5, tanpa real-time shadow berat. Loader memberi peringatan bila model melewati 40 ribu triangle dan mematikan shadow karakter.
