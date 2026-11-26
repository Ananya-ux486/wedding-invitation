# Supriya & Rishabh – Wedding Invitation Website

Pure HTML + CSS + Vanilla JS (+ Tailwind CDN, Google Fonts). No backend.

## Run
1. Open the folder in VS Code → install the **Live Server** extension.
2. Right-click `index.html` → **Open with Live Server**. (Needs internet for fonts, Tailwind CDN and the Google Maps embed.)
3. Deploy: upload the whole folder to Netlify / GitHub Pages.

## Music (you must add this file)
Place your legally obtained MP3 at: `assets/music/wedding-music.mp3`
Music starts only after the guest taps "Open Invitation". If the file is missing, a small message appears instead of a broken player. I could not download or verify the track used on the reference site, so please use a royalty-free Indian wedding instrumental (or a track you have rights to).

## Edit content
- Text: `index.html` – each line has Hindi (inside tag) and English (`data-en="..."`).
- Photos: `assets/images/bride-groom-1.jpg`, `bride-groom-2.jpg` (your originals, unedited).
- Countdown target: `js/script.js` → `2026-12-09T00:00:00+05:30` (add the real muhurat/baraat time when known).

## Please confirm (differences/unclear in the card)
- Groom's grandmother: card prints **सूरजमुखी गुप्ता**; your brief said "सरस्वती गुप्ता". Card spelling used.
- Bride's grandparents line: card prints **सुपौत्री**; your brief said "सुपुत्री". Card wording used.
- Baraat/Sajal Nayan times: card only says "रात्रि बेला" / "प्रातः बेला".
- Ganesha: a gold ॐ symbol is used. Put your Ganesha PNG in `assets/images/` and swap it in if you want an illustration.
- Card extras not included: contact numbers, relatives' lists (दर्शनाभिलाषी etc.), "रम्या (लाड़ो)" note.
