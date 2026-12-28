# Ahmed A. Metwally — Academic Website

A lightweight, static academic homepage built with plain HTML, vanilla CSS, and minimal JavaScript — modeled after the clean Jon Barron / Samuel Schmidgall academic style, with zero build step and instant GitHub Pages deployment.

## Repository Structure

```
aametwally.github.io/
├── index.html                  # Main site content (SEO + JSON-LD included)
├── styles.css                  # Minimalist, responsive Lato stylesheet
├── script.js                   # Topic filter, BibTeX toggle/copy, figure lightbox
├── .nojekyll                   # Bypass Jekyll for fastest GitHub Pages serving
└── assets/
    ├── profile.jpg             # Portrait headshot (460x460)
    ├── Ahmed_Metwally_CV.pdf   # Downloadable CV PDF
    └── img/papers/             # 21 optimized publication figure thumbnails (~1.3 MB total)
```

## Deploy to GitHub Pages

1. Create or open the repository named **`aametwally.github.io`** under `https://github.com/aametwally`.
2. Push all files from this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial academic website"
   git branch -M main
   git remote add origin https://github.com/aametwally/aametwally.github.io.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages** and ensure **Source** is set to **Deploy from a branch** → `main` / `/ (root)`.
4. Your site will be live at **`https://aametwally.github.io/`** within ~1 minute.

## Notes on Updating

- **CV**: Replace `assets/Ahmed_Metwally_CV.pdf` whenever you upload a newer PDF.
- **Headshot**: Replace `assets/profile.jpg` (a square or portrait photo looks best).
- **Personal Health Agent (Nature 2026) figure**: `assets/img/papers/pha_2026.jpg` is currently a clean schematic diagram summarizing the multi-agent architecture; feel free to swap it with the published figure from the paper if desired.
- **Phone number**: Intentionally omitted from the public HTML for privacy; your email (`aametwally1@gmail.com`) is linked directly.
- **Google Scholar metrics**: Currently reflects live public Scholar metrics (`6,194` citations, `h-index 30`). Update the hero metrics line periodically.
