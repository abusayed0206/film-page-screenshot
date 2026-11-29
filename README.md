## Letterboxd Poster 🎬

This project is archived. Use [PosterBoi](https://lb.sayed.app/u/abusayed) to see the current poster wall and download it as a PNG. The maintained source lives in the [PosterBoi repository](https://github.com/abusayed0206/posterboi).

The daily screenshot job has ended. The [last published JPEG](https://letterboxd.sayed.app/film.jpg) is available as a snapshot.

This project fetched Letterboxd RSS feeds through a Cloudflare Worker and captured the resulting poster grid as an image.

---

### Motivation & Challenges

- **Cloudflare Browser Rendering:**  
  My initial approach involved using Cloudflare Browser Rendering, but it requires a paid plan 💸.
- **Cloudflare Worker Puppeteer:**  
  I also tried Cloudflare's forked Puppeteer on their free worker tier, but it was either broken or I couldn’t get it working 🤷‍♂️.

---

### How It Worked

1. **Automated Screenshot:**  
   A [GitHub Actions](.github/workflows/screenshot.yml) workflow used Puppeteer to capture the poster grid once a day.

2. **Automatic Push:**  
   The workflow committed the screenshot (`film.jpg`) and its timestamp in `index.html`.

3. **Instant Static Deployment:**  
   [Cloudflare Pages](https://pages.cloudflare.com/) published the updated site and image.

---

### Final Snapshot

- **Poster image:**  
  ![Final Letterboxd poster snapshot](https://letterboxdlrs.pages.dev/film.jpg)

- **Webpage with context:**  
  [https://letterboxdlrs.pages.dev/](https://letterboxdlrs.pages.dev/)

---

### ⚙️ Technology Stack

- **GitHub Actions:** Automates the daily screenshot and git push.
- **Puppeteer:** Headless browser for rendering and capturing screenshots.
- **Cloudflare Pages:** Deploys and serves the static site and image from the edge for fast global access.

---

### ⏱️ Efficiency

- **Build Time:** Each GitHub Actions run takes ~1–2 minutes per day (≈ 60–70 min/month).
- **Hosting:** Using Cloudflare Pages for low-latency, edge-cached static hosting.  
  *(GitHub Pages is also supported, but Cloudflare offers better global performance.)*

---

### 🙏 Achknowledgement

- This project is solely based on [letterboxd-diary-embe](https://github.com/timciep/letterboxd-diary-embed)
- Worker to poster-style webpage avaiable [here](https://github.com/abusayed0206/letterboxd-diary-embed)

### 📂 Files

- `film.jpg` — The final screenshot.
- `index.html` — Webpage displaying the screenshot with metadata.
- `.github/workflows/screenshot.yml` — Automation workflow.
- `package.json` — Puppeteer dependency.

---

### 📜 License

MIT License © 2024 [MD. ABU SAYED](https://github.com/abusayed0206)

---
