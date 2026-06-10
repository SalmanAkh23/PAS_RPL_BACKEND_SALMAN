# TODO: Perbaiki koneksi DB & pastikan register masuk tabel

## Step 1 — Pastikan environment MySQL benar
- Pastikan `DB_TYPE=mysql`
- Pastikan `DB_NAME=uas-fullstack` (bukan `uas_db`)
- Pastikan `DB_HOST/DB_USER/DB_PASS` sesuai dengan XAMPP MySQL

## Step 2 — Pastikan tabel dibuat
- Jalankan backend dengan `synchronize: true` (sudah ada di code)
- Pastikan tidak ada error koneksi saat boot

## Step 3 — Verifikasi register masuk DB
- Call POST `http://localhost:<PORT>/api/auth/register` dengan body minimal:
  - `{ "name": "...", "email": "...", "password": "..." }`
- Pastikan response berhasil (token + user)

## Step 4 — Verifikasi di MySQL
- Buka MySQL dan cek tabel `user`.
- Pastikan kolom `email` unique dan row baru masuk.

## Step 5 — Troubleshooting jika masih belum masuk
- Pastikan backend tidak pakai SQLite (`db.sqlite`) secara tidak sengaja.
- Pastikan koneksi TypeORM menunjuk database yang benar.

