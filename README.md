# Apriyudha

Portofolio satu halaman di [apriyudha.cv](https://apriyudha.cv), dibuat dengan TanStack Start, React dan TypeScript. Halaman utama dirender saat build. Font dan ilustrasi dimuat dari situs ini.

## Menjalankan di komputer

Gunakan Node.js 24 dan npm.

```bash
npm ci
npm run dev
```

Buka alamat yang dicetak Vite, biasanya http://localhost:5173.

## Memeriksa hasil

```bash
npm run build
npx playwright install chromium --only-shell
npm test
npm run preview
```

Pengujian memakai hasil build lokal. Untuk menguji situs yang sudah tayang, jalankan `SITE=https://apriyudha.cv/ npm test`.

## Mengubah situs

- Isi dan navigasi ada di [halaman utama](src/routes/index.tsx).
- Ilustrasi digambar langsung dalam [Cat.tsx](src/Cat.tsx) dan [Sketch.tsx](src/Sketch.tsx).
- Pengaturan gerak ada di [useScroll.ts](src/useScroll.ts). Preferensi pengurangan gerak perangkat dihormati.
- Arah visual ada di [DESIGN.md](DESIGN.md), dengan tema dan tata letak di [style.css](src/style.css).

## Publikasi

Unggah isi `dist/client` sebagai Workers Static Assets ke Worker `apriyudha-cv` melalui Cloudflare MCP. Pertahankan jalur berkas relatif terhadap direktori tersebut. Periksa versi di workers.dev dan domain utama sesudah publikasi. Push Git sendiri tidak memperbarui Worker.
