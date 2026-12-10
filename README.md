# Patrick & Sandrine — Wedding Website

A fast, static website (HTML + CSS + JavaScript). No build step, no database, no dependencies.
Works in English and Kinyarwanda (toggle in the top bar).

## Files
```
index.html        page structure
css/style.css     design
js/config.js      >>> ALL CONTENT LIVES HERE (date, venues, story, FAQ, RSVP settings, translations)
js/main.js        countdown, language switch, RSVP, calendar download
assets/           favicon + put your photos here
```

## 1. Personalise (edit js/config.js only)
- `date` / `endTime` — wedding date and time (Rwanda time, +02:00)
- `events` — dowry, religious ceremony, reception: times, venue names, addresses, map search text
- `story`, `faq`, `travel`, `gifts` — replace placeholders with your real text (English + Kinyarwanda)
- `heroImage` — e.g. `"assets/hero.jpg"` for a full-screen couple photo
- `gallery` — e.g. `[{ src: "assets/p1.jpg", alt: "Patrick and Sandrine" }]` (compress photos to under 400 KB each)
- `groom.instagram` / `bride.instagram` — profile links
- Kinyarwanda text was written in good faith: have a native speaker proofread it.

## 2. Connect the RSVP form (choose one, in `SITE.rsvp`)
- **Formspree (easiest):** create a free form at formspree.io, paste the URL into `endpoint`.
- **Google Sheet:** create a Sheet, then Extensions > Apps Script, paste:
  ```js
  function doPost(e){
    var d = JSON.parse(e.postData.contents);
    SpreadsheetApp.getActiveSheet().appendRow([new Date(), d.name, d.email, d.phone, d.attending, d.adults, d.children, d.dietary, d.message]);
    return ContentService.createTextOutput('ok');
  }
  ```
  Deploy > New deployment > Web app > "Anyone", then paste the web-app URL into `endpoint`.
- **WhatsApp:** set `whatsapp: "2507XXXXXXXX"`; replies open as a pre-filled WhatsApp message.
- **Email:** set `email`.
If all are empty the form still works visually but replies are NOT delivered anywhere.

## 3. Test locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## 4. Host it (free options)
- **Netlify:** drag-and-drop this folder at app.netlify.com/drop.
- **Cloudflare Pages / GitHub Pages / Vercel:** upload the folder, no build command, output directory `/`.
- **Your own server:** copy the folder to the web root (Nginx/Apache/IIS). Use HTTPS.
Then point a custom domain (e.g. patrickandsandrine.com) at it.

Fonts (Cormorant Garamond, Jost, Pinyon Script) load from Google Fonts; the site falls back to system serif fonts offline.
