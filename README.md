# DanielPakkala.com — Standalone Website

A standalone HTML/CSS/JS copy of Daniel Pakkala's Mechanical Engineering portfolio and Photography section, ready to host for free on **GitHub Pages**.

## Files
- `index.html` — Home page (hero, Mission, photography teaser, CTA, layered wave divider)
- `portfolio.html` — Portfolio overview (3 project cards)
- `resume.html` — Updated resume (phone and school email redacted for public privacy; printable)
- `latex.html` — Differential Equations LaTeX document (6 pages with click-to-zoom lightbox)
- `bee-gate.html` — BeeGate automated beehive entrance valve (CAD renders, engineering drawings, prototype & automation)
- `window-shade.html` — Window Shade CAD assembly rendering and isometric engineering drawing
- `photography.html` — Photos by Dan full-screen seaside welcome page
- `photos/` — Dedicated Photos by Dan sub-pages (`portfolio.html`, `about.html`, `contact.html`)
- `contact.html` — Contact page with email, LinkedIn, and location
- `css/styles.css` — Shared styling and responsive layout
- `js/main.js` — Mobile menu drawer, gallery filters, and image lightbox
- `assets/` — Optimized local images and vector logo (no Wix CDN links)

## How to Host This Free on GitHub Pages

1. **Create a free GitHub account** at [github.com](https://github.com) (if you don't already have one).
2. **Create a new repository:**
   - Click the **`+`** icon in the top-right corner &rarr; **New repository**.
   - Name it **`danielpakkala.github.io`** (use your exact GitHub username before `.github.io`) *or* any repo name like **`portfolio-site`**.
   - Keep it **Public**.
   - Leave "Initialize this repository with a README" unchecked.
   - Click **Create repository**.
3. **Upload the files inside `site/`:**
   - On the empty repository page, click **uploading an existing file**.
   - Open `WebsiteStuff/site/` on your computer.
   - **Select everything *inside* `site/`** (`index.html`, `portfolio.html`, `resume.html`, `latex.html`, `web-design.html`, `photography.html`, `contact.html`, `css/`, `js/`, `assets/`, `README.md`) and drag them into the GitHub upload area. *(Make sure `index.html` sits at the root of the repo, not inside a nested `site/` folder.)*
   - Scroll down and click **Commit changes**.
4. **Turn on GitHub Pages:**
   - Go to **Settings** &rarr; **Pages** (in the left sidebar).
   - Under **Build and deployment** &rarr; **Source**, pick **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. **Visit your live site!**
   - Wait 1–2 minutes and refresh the Pages settings screen—your live URL will appear at the top (e.g., `https://<your-username>.github.io/` or `https://<your-username>.github.io/portfolio-site/`).

### Updating Your Site Later
- To edit text on a page, open the `.html` file on GitHub and click the pencil icon (Edit), or edit locally and re-upload the changed file.
- Every change committed to `main` automatically updates your live site within ~1 minute.

### Optional: Connecting `DanielPakkala.com`
1. In **Settings &rarr; Pages**, enter `danielpakkala.com` under **Custom domain** and click **Save**.
2. At your domain registrar (where you bought `DanielPakkala.com`), update DNS records to point to GitHub Pages:
   - 4 `A` records for `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - 1 `CNAME` record for `www` pointing to `<your-username>.github.io`.
3. Once DNS propagates, check **Enforce HTTPS** in GitHub Pages settings.
