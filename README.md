# Official BlenBonz App

## Pasang pertama kali
1. Buat repository **Public** di GitHub, branch `main`.
2. Ekstrak ZIP, lalu upload **isi** folder `blenbonz-web` (bukan ZIP-nya).
3. Pastikan `.github/workflows/website.yml` ikut terupload. Kalau tidak (sering terjadi di HP):
   **Add file > Create new file**, ketik nama `.github/workflows/website.yml`, tempel isinya.
4. **Settings > Pages > Source: GitHub Actions**.
5. **Actions > Website BlenBonz > Run workflow**.

Alamat website: `https://USERNAME.github.io/NAMA-REPO/`

## Rilis update
1. Upload APK baru ke folder `apk/` (upload lewat web maksimal 25 MB).
2. **Actions > Website BlenBonz > Run workflow**.
3. Isi nama file (persis), nomor versi, dan menit hitung mundur (60 = 1 jam).

Dijalankan pukul 18.00 dengan 60 menit, tombol **Download update** muncul sekitar pukul 19.00.

## Catatan
Hitung mundur hanya menyembunyikan tombol. Di repository publik, APK baru sudah bisa
diambil orang yang tahu alamat filenya.
