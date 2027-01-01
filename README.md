# Poket QR

Dompet peribadi untuk simpan semua QR terima duit (bank dan e-wallet) dalam satu tempat. App web, tiada server dan tiada akaun.

## Ciri

- Tambah QR daripada screenshot. QR dibaca dan dilukis semula supaya tajam.
- Kad bank tersimpan dalam poket jeans. Tekan untuk tarik keluar, swipe untuk tukar bank, tarik ke bawah untuk masukkan semula.
- 12 warna dan 6 corak batik dan songket untuk setiap kad.
- Semak QR bayaran: beri amaran jika kod rosak, sekali guna atau sudah ada.
- Lencana dua huruf untuk 31 bank dan e-wallet di Malaysia. Logo rasmi tidak disertakan, tetapi anda boleh tambah gambar logo sendiri dari galeri.
- Skrin penuh untuk orang scan, dan kongsi kad sebagai gambar.
- Papar jumlah sebagai nota. Pembayar masih perlu taip sendiri dalam app bank.
- Sandaran: simpan semua kad ke fail JSON dan pulihkan semula.
- Boleh dipasang di Home Screen dan digunakan tanpa internet selepas dibuka sekali.

## Buka sebagai app (GitHub Pages)

1. Pergi ke **Settings > Pages**.
2. Di **Source**, pilih **Deploy from a branch**, kemudian `main` dan `/ (root)`. Tekan **Save**.
3. Tunggu sebentar, kemudian buka `https://nnother-23.github.io/Pocket-QR/` di telefon.
4. Dalam menu browser, pilih **Add to Home screen** atau **Install app**.

GitHub Pages percuma memerlukan repo **public**. Repo ini hanya mengandungi kod, bukan QR anda.

## Data

Kad disimpan dalam browser telefon itu sahaja (`localStorage`) dan tidak dihantar ke mana-mana. Jika data browser dipadam, kad turut hilang, jadi gunakan **Simpan sandaran**. Jangan muat naik fail sandaran ke repo ini.

## Fail

| Fail | Fungsi |
| --- | --- |
| `index.html` | Seluruh app: reka bentuk dan kod |
| `sw.js` | Sokongan tanpa internet |
| `manifest.webmanifest`, `icon.svg` | Nama dan ikon semasa dipasang |

Menggunakan [jsQR](https://github.com/cozmo/jsQR) untuk baca QR dan [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) untuk lukis QR, dimuatkan dari jsDelivr.

Bukan app rasmi mana-mana bank atau DuitNow.
