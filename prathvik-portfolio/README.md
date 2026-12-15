# Prathvik: Portfolio Website

React + Vite + Tailwind CSS + Lucide icons. Dark theme, responsive, keyboard accessible, semantic HTML for recruiters and ATS parsers.

## 1. Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## 2. Fill in your details (all in `src/data.js`)
Anything starting with `REPLACE` shows as a dashed "(add link)" item on the site until you change it:
- `email`, `github`, `linkedin`
- `resume`: copy your PDF into `/public` and set its file name, e.g. `'Prathvik_Resume.pdf'`
- `photo` (optional): copy an image into `/public`, e.g. `'profile.jpg'`
- each project's `github` link

Also edit the page title and description in `index.html` if you want different search/ATS text.

## 3. Deploy free on Vercel (easiest)
1. Push this folder to a new GitHub repository.
2. Go to vercel.com, sign in with GitHub, click **Add New > Project** and import the repo.
3. Vercel detects Vite. Keep the defaults (Build: `npm run build`, Output: `dist`) and click **Deploy**.
4. Every push to `main` redeploys automatically. You get a free `*.vercel.app` URL.

## 4. Deploy free on GitHub Pages
1. Push this folder to a GitHub repository with the `main` branch.
2. In the repo, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The included workflow (`.github/workflows/deploy.yml`) builds and publishes the site.
4. Your site appears at `https://<username>.github.io/<repo-name>/`.
