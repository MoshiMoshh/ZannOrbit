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

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, always on: `antislop`: `.hermes/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.hermes/skills/antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting`: `.hermes/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.hermes/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.hermes/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `antislop-code`: `.hermes/skills/antislop-code/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->
