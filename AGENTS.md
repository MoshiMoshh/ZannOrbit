# Instruksi untuk Hermes Agent di Workspace ZannOrbit

## Aturan Penggunaan Website & Browser
Saat diminta membuka, memeriksa, atau menguji website (baik website lokal seperti `http://localhost:5173` maupun website live):
1. **Gunakan Browser Tools Bawaan:**
   - Gunakan `browser_navigate` untuk membuka URL.
   - Gunakan `browser_snapshot` atau `browser_vision` untuk melihat isi elemen DOM, screenshot, dan interaksi halaman.
   - Gunakan `browser_click`, `browser_type`, atau `browser_scroll` untuk interaksi pengguna.
   - Gunakan `web_extract` untuk mengambil teks konten artikel/website secara cepat.
   - Gunakan `web_search` untuk mencari informasi di internet.

2. **DILARANG Menggunakan Script Shell / Bash Curl untuk Scraping:**
   - Jangan menjalankan perintah bash seperti `curl ... > /tmp/live.html` atau script scraping manual di terminal Windows kecuali diminta secara eksplisit.
   - Sistem ini berjalan di Windows (`win32-x64`), sehingga path seperti `/tmp/` tidak tersedia secara native di Command Prompt/PowerShell.

3. **Pengujian Website Lokal (Vite):**
   - Jalankan `npm run dev` di background jika server lokal belum menyala.
   - Buka `http://localhost:5173` menggunakan `browser_navigate` untuk verifikasi visual dan responsivitas.
