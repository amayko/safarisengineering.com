# Publishing safarisengineering.com

This folder (`/home/antigravity/safaris_website/`) contains the complete static production website configured for **https://safarisengineering.com**.

## Included Domain & SEO Files
- `index.html` — Main responsive website with canonical URL (`https://safarisengineering.com/`), Open Graph / Twitter metadata, favicon, and Organization + LocalBusiness JSON-LD schema.
- `styles.css` & `app.js` — Design system stylesheet and interactive division switcher, portfolio filter, and RFQ inquiry brief generator.
- `CNAME` — Pre-configured with `safarisengineering.com` for GitHub Pages / static hosts.
- `robots.txt` & `sitemap.xml` — Search indexing rules pointing to `https://safarisengineering.com/sitemap.xml`.
- `manifest.webmanifest` — Site metadata and emblem icon declaration.
- `404.html` — Branded fallback page returning visitors to `safarisengineering.com`.
- `assets/` — Brand logos, bespoke sector photography, and vector patterns.

## Deploying to Your Domain (`safarisengineering.com`)

### Option A: Shared Hosting / cPanel (Apache or Nginx)
1. Upload the entire contents of `/home/antigravity/safaris_website/` into `public_html/` (or your virtual host document root).
2. Ensure SSL/HTTPS (`Let's Encrypt` / AutoSSL) is enabled for both `safarisengineering.com` and `www.safarisengineering.com`.
3. Optionally create a forwarding mailbox `info@safarisengineering.com` forwarding to `safarisering@gmail.com`.

### Option B: Cloudflare Pages / Netlify / GitHub Pages
1. Push the contents of `/home/antigravity/safaris_website/` to a Git repository (or drag-and-drop upload on Cloudflare Pages / Netlify).
2. In your DNS provider for `safarisengineering.com`, configure:
   - **Apex (`@`)**: `A` / `ALIAS` / flattened `CNAME` pointing to your hosting provider IPs.
   - **`www` subdomain**: `CNAME` pointing to `safarisengineering.com` (or your host target) with HTTPS redirect enabled.
