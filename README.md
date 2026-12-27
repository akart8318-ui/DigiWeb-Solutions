# DigiWeb Solutions

Official website for **DigiWeb Solutions** — an in-house Digital Marketing and Full-Stack Web Development team.

## Highlights

- **Brand Identity:** Built around the official DigiWeb Solutions logo (`#14213D` Navy, `#FF5A1F` Signal Orange, `#F7F4EE` Warm Cream) with custom `Bricolage Grotesque` + `Instrument Sans` typography.
- **Interactive 3D Emblem:** Extruded beveled 3D Three.js `D` logo sculpture with expanding orange signal pulse rings, pointer parallax, and scroll-linked depth.
- **Digital Marketing First:** Interactive 6-category command board covering SEO & Analytics, Social Media Marketing, Paid Advertising, Content & Creative Marketing, Marketing Automation, and Local Business Marketing.
- **Creative Production Studio:** Dual opposing kinetic marquees featuring all 9 tools (*Premiere Pro, After Effects, DaVinci Resolve, Final Cut Pro, CapCut, Adobe Illustrator, Adobe Photoshop, Canva, Figma*) with trailing brand icons.
- **Full-Stack Web & AI Stack:** 5-layer interactive explorer (*Frontend, Backend, Database & Cloud, Design & UX, AI & Automation*) with crisp brand logos.
- **SEO Ready:** Complete Open Graph, Twitter Card, JSON-LD `Organization` + `OfferCatalog` structured data, `<noscript>` fallback, `robots.txt`, `sitemap.xml`, and `manifest.webmanifest`.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Content & Assets

All editable company details, contact placeholders, team member portrait slots (`photoUrl`), and portfolio samples live in `src/data/site.ts`.

Before deploying to your live domain, replace `https://yourdomain.com` in:
- `index.html` (`<link rel="canonical">`)
- `public/robots.txt` (`Sitemap:`)
- `public/sitemap.xml` (`<loc>`)
