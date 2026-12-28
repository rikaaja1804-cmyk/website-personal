# Sweet Nastar — Website Dinamis

## Fitur dinamis
- Katalog produk dari data JavaScript.
- Pencarian produk langsung.
- Filter kategori dan pengurutan harga/nama.
- Keranjang belanja: tambah, kurang, hapus, dan hitung total.
- Keranjang tersimpan di localStorage (tetap ada setelah refresh pada browser yang sama).
- Checkout menyusun ringkasan pesanan dan membuka WhatsApp.
- Dark mode tersimpan di localStorage.
- Navigasi responsif untuk HP.
- Form kontak mengirim isi pesan ke WhatsApp.
- FAQ interaktif dengan elemen details/summary.

## Menjalankan
Ekstrak ZIP lalu buka `index.html` di browser. Untuk pengembangan, disarankan menggunakan VS Code + ekstensi Live Server.

## Wajib disesuaikan
Buka `js/app.js`, ganti `nomorWhatsApp = "6281234567890"` dengan nomor WhatsApp toko (format 62 tanpa +).
Di array `products`, ubah nama, harga, deskripsi, kategori, dan gambar sesuai produk asli.
Ganti alamat, email, Instagram, serta foto ilustrasi pada folder `images/`.

## Catatan
Ini adalah website front-end dinamis. Data produk dan keranjang tersimpan di sisi browser, belum menggunakan database/server. Untuk toko online dengan login admin, stok lintas perangkat, pembayaran otomatis, dan pengelolaan pesanan terpusat, perlu backend dan database.
