# ZakkaSite — Sito Personale / Portfolio CV

## Obiettivo del Progetto

Sito web personale in stile curriculum vitae, pubblicato su GitHub Pages come `gianlucazaccarelli.github.io`.
Deve essere professionale, veloce, accessibile e moderno.

---

## Stack Tecnologico

### Framework e Build
- **Astro 7** — framework statico, zero JS di default
- **TypeScript** — tipizzazione su tutti i file `.ts` e `.astro` (`astro/tsconfigs/strict`)
- **Tailwind CSS v4** — utility-first, plugin Vite `@tailwindcss/vite`; configurazione tramite `@theme` in `src/styles/global.css` (nessun `tailwind.config.ts`)
- **Font**: Inter, Fraunces e JetBrains Mono variabili, ridotti ai caratteri latini e agli assi usati da `scripts/subset-fonts.py` (sorgente `@fontsource-variable`, output versionato in `src/fonts/`, `@font-face` in `global.css`). `CvDocument` usa ancora Fontsource per il PDF
- **Animazioni native**: Web Animations API (WAAPI) per il marquee dell'hero, CSS keyframes / transition per il loading screen. Nessuna libreria di animazione (no GSAP, no Motion).
- **Sitemap**: `@astrojs/sitemap` genera `sitemap-index.xml` in build (esclude `/cv-print`)

### Internazionalizzazione
- **Locale supportati**: `it` (default, `/`) e `en` (`/en/`)
- Tipo `Locale` in `src/data/types.ts`; tutti i componenti accettano la prop `locale`
- `getProfile(locale)` in `src/data/profile.ts` restituisce il profilo con override per lingua
- Negli altri file dati ogni campo traducibile è `Localized<T>` (`'valore'` oppure `{ it, en }`), risolto con `tr()` di `src/data/localize.ts`: le traduzioni stanno accanto alla voce, niente override per indice
- Le pagine `src/pages/index.astro` (it) e `src/pages/en.astro` (en) sono identiche tranne per il `locale` passato ai componenti
- Tutte le label UI sono inline nei componenti (oggetto `labels` switchato per `locale`)
- Per SEO: `<html lang={locale}>`, `<link rel="alternate" hreflang>` e `og:locale` gestiti in `BaseLayout.astro`

### Deployment
- **GitHub Pages** — via GitHub Actions (workflow `.github/workflows/deploy.yml`)
- Output: cartella `dist/` generata da `astro build`
- `site` impostato in `astro.config.mjs`. La repo è `username.github.io`, quindi `base` non è necessario

### Qualità del Codice
- **ESLint** (flat config, `eslint.config.mjs`) + **Prettier** (con `prettier-plugin-astro`)
- **Astro Check** — controllo tipi nei file `.astro` (`npm run check`)
- **Playwright** — test e2e + visual regression (`npm run test:e2e`). Disattivati in CI: gli snapshot sono generati su Windows e vanno rigenerati su Linux prima di riattivarli. `PW_PORT` cambia la porta del dev server dei test (se la 4323 è occupata), `PW_CHROMIUM` punta a un Chromium già installato; `tests/e2e/screenshot.css` nasconde header, folio e toolbar di Astro negli snapshot

### Generazione PDF del CV
- Script `scripts/generate-pdf.mjs` avvia un server statico su `dist/` e usa Puppeteer per stampare `/cv-print` in `public/cv.pdf` e `/cv-print-en` in `public/cv-en.pdf`
- Entrambe le pagine renderizzano `src/components/CvDocument.astro` con il `locale` corrispondente; `profile.cvPath` punta al PDF della lingua
- Invocato in CI dal workflow di deploy dopo `astro build`

---

## Struttura del Progetto

```
GianlucaZaccarelli.github.io/
├── .github/workflows/deploy.yml  # GitHub Actions → GitHub Pages
├── docs/foto/                   # Scatti originali + ricetta di hero e og-image (README)
├── docs/design/logo-zg/         # Marchio "ZG. punto in corsa": src/ (generatore) + kit/ (asset, linee guida)
├── public/
│   ├── favicon.svg, favicon.ico  # Dal kit (docs/design/logo-zg/kit/app)
│   ├── apple-touch-icon.png, icon-*.png, site.webmanifest (it), site-en.webmanifest
│   ├── robots.txt
│   ├── icons/                    # SVG devicons v2.16.0 copiati in locale
│   └── cv.pdf, cv-en.pdf         # Generati in build, non committati
├── scripts/
│   ├── generate-pdf.mjs          # Server statico + Puppeteer → public/cv*.pdf
│   ├── fetch-github-stats.mjs    # Calendario contribuzioni GitHub → src/data/github-activity.json (GITHUB_TOKEN)
│   └── subset-fonts.py           # Font ridotti → src/fonts/ (fonttools + brotli)
├── src/
│   ├── components/
│   │   ├── Header.astro          # Navbar + hero fullscreen
│   │   ├── LoadingScreen.astro   # Intro animata (CSS + WAAPI)
│   │   ├── CvDocument.astro      # CV A4 stampabile, usato da cv-print(-en)
│   │   ├── FlagIcon.astro        # Bandierine SVG per lingua
│   │   ├── LogoMark.astro        # Marchio ZG. (generato da docs/design/logo-zg/src/web.mjs)
│   │   ├── About.astro
│   │   ├── Experience.astro
│   │   ├── Education.astro
│   │   ├── Skills.astro
│   │   ├── GitHubActivity.astro  # Contribuzioni GitHub dell'ultimo anno, in fondo a Skills
│   │   ├── Projects.astro
│   │   ├── ZakStack.astro        # ZakStack: logo animato (public/zakstack.svg, dal README del profilo, senza il fondo) su targa scura + cosa include
│   │   ├── Personal.astro        # "Fuori orario": estetica, moto, galleria
│   │   ├── Contact.astro
│   │   ├── Footer.astro
│   │   ├── PrivacyPage.astro     # Informativa it/en standalone: niente cookie, niente statistiche
│   │   └── SocialIcon.astro      # SVG inline per linkedin/github/instagram/mail
│   ├── assets/                   # foto/ (hero-ritratto-bn.jpg, cv-ritratto.jpg, galleria/), og-image.jpg (1200×630), logos/*.webp
│   ├── data/
│   │   ├── types.ts              # Interfacce condivise
│   │   ├── localize.ts           # Localized<T> + tr()
│   │   ├── icons.ts              # Mappa tecnologia → icona in public/icons
│   │   ├── profile.ts            # Info personali + socialLinks + anniEsperienza (contati in build)
│   │   ├── experience.ts
│   │   ├── education.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── zakstack.ts           # Testi della sezione ZakStack
│   │   └── personal.ts           # Testi di "Fuori orario" + foto della galleria
│   ├── layouts/
│   │   └── BaseLayout.astro      # <head> SEO/OG + LoadingScreen + slot
│   ├── pages/
│   │   ├── index.astro           # Single-page CV (locale: it)
│   │   ├── en.astro              # Versione inglese (/en/)
│   │   ├── cv-print.astro        # CV stampabile IT per Puppeteer
│   │   ├── cv-print-en.astro     # CV stampabile EN per Puppeteer
│   │   ├── privacy.astro, en/privacy.astro  # Informativa privacy (PrivacyPage.astro), link nel footer
│   │   └── 404.astro             # Pagina 404 standalone bilingue
│   └── styles/
│       └── global.css            # @import tailwindcss + @theme design tokens
├── astro.config.mjs
├── tsconfig.json
├── eslint.config.mjs
├── .prettierrc.json
├── package.json
└── CLAUDE.md
```

---

## Regole di Sviluppo

### Generale
- **Single Page Application**: tutto il CV in `index.astro` (it) / `en.astro` (en), sezioni con anchor link (`#about`, `#experience`, ...). Le pagine `cv-print*.astro` sono dedicate alla generazione PDF e non vanno linkate dalla navigazione.
- **No dipendenze superflue**: aggiungere un pacchetto solo se strettamente necessario
- **Dati separati dalla UI**: tutti i contenuti (esperienze, skill, ecc.) vivono in `src/data/` come TypeScript con tipi espliciti in `types.ts`
- **Nessun framework UI runtime** (no React, no Vue) e **nessuna libreria di animazione**: solo componenti Astro + piccoli script vanilla. Le animazioni complesse usano CSS, Web Animations API e `requestAnimationFrame`
- **Accessibilità**: tag semantici HTML5 (`<section>`, `<article>`, `<nav>`, `<main id="main">`), attributi `aria-label` dove necessario, contrasto WCAG AA, rispetto di `prefers-reduced-motion` per le animazioni decorative, skip link verso `#main`

### TypeScript
- `strict: true` (ereditato da `astro/tsconfigs/strict`)
- Definire interfacce per i dati in `src/data/types.ts`
- Nessun `any` implicito; evitare anche `any` esplicito

### CSS / Tailwind
- Usare Tailwind utility classes direttamente negli attributi `class`
- CSS custom in blocchi `<style>` scoped dei componenti è ammesso per animazioni complesse (hero, marquee, loading screen)
- Design tokens (brand, surface, font) definiti via `@theme` in `src/styles/global.css`
- Vetro (Liquid Glass, come ZakStack): token `--vetro-*` e classe `.lastra` in `global.css`, solo su header, sue pill e menu mobile; mai sul contenuto
- Dark mode class-based: `@variant dark (&:where(.dark, .dark *))`; lo switch è gestito da `Header.astro` e persiste in `localStorage`
- Design responsive mobile-first: `sm:`, `md:`, `lg:` breakpoints

### Contenuto e SEO
- **Nessun cookie, nessuna statistica, nessuna risorsa esterna a runtime**: per questo niente banner. Se si aggiunge qualcosa che traccia o carica da terzi, va aggiornata `PrivacyPage.astro` (e valutato il consenso)
- `<title>`, `<meta name="description">`, Open Graph e Twitter Card in `BaseLayout.astro` differenziati per `locale`
- `lang={locale}` sul tag `<html>`, `og:locale` coerente (`it_IT` / `en_US`)
- `<link rel="alternate" hreflang="it|en|x-default">` per ogni pagina
- JSON-LD `Person` schema con `knowsAbout`, `sameAs` (social), `subjectOf` (CV PDF)
- Immagini con `loading="lazy" decoding="async"` (ad eccezione dell'immagine hero, che usa `<Picture>` AVIF + WebP con `loading="eager"` e `fetchpriority="high"` per LCP)
- Link a GitHub, LinkedIn, Instagram, email nella sezione Contact e nel footer (tramite `socialLinks` in `profile.ts`)
- Immagine Open Graph dedicata `src/assets/og-image.jpg` (1200×630): se cambia la foto va rigenerata
- `robots.txt` in `public/` con riferimento alla sitemap

### Immagini e Asset statici
- Foto e loghi vivono in `src/assets/` e si rendono con `<Image>` di Astro (ottimizzazione + srcset)
- Asset serviti da `public/` (icone) restano `<img>` HTML standard
- Indicare sempre `width`/`height` e attributi `loading`/`decoding` per prevenire CLS
- Icone: SVG copiati in `public/icons/` e mappati in `src/data/icons.ts` — devicons v2.16.0 per prodotti reali, Lucide v1.47.0 (`lucide-*.svg`, stroke ricolorato `#d97757`) per i concetti. Mai il logo di un prodotto su un concetto. Icona decorativa accanto al nome → `alt=""`. Un'icona nuova si guarda anche nel tema scuro: quelle nere o cupe hanno un filtro in `global.css`

### Performance
- Target Lighthouse: Performance ≥ 95, Accessibility ≥ 95, Best Practices = 100, SEO = 100
- Ascolto scroll: usare un unico listener con `requestAnimationFrame` invece di più listener indipendenti
- Font con `font-display: swap`; Fraunces tiene gli assi `opsz`/`SOFT` (wght 100–600, WONK fisso a 1) + italic con `SOFT` fisso a 100 (ogni corsivo lo usa: un corsivo con altro `SOFT` richiede di rigenerare); Fraunces e Inter in `preload` in `BaseLayout.astro`. Se servono nuovi caratteri o pesi: aggiornare `scripts/subset-fonts.py` e rigenerare

---

## GitHub Actions — Deploy

File `.github/workflows/deploy.yml` (push su `main`, manuale, e ogni lunedì per aggiornare le contribuzioni GitHub): checkout → setup-node 22 → `npm ci` → `npm run lint` → `npm run check` → `node scripts/fetch-github-stats.mjs` → `npm run build` → `node scripts/generate-pdf.mjs` → copia `public/cv.pdf` e `public/cv-en.pdf` in `dist/` → `upload-pages-artifact` → `deploy-pages`.

---

## Comandi Utili

```bash
npm install              # Installazione dipendenze
npm run dev              # Dev server locale (http://localhost:4323)
npm run build            # Build produzione → dist/
npm run preview          # Preview della build locale
npm run check            # Type-check file .astro
npm run generate:cv      # Genera public/cv.pdf + cv-en.pdf (richiede build previa)
npm run lint             # ESLint
npm run format           # Prettier --write
npm run format:check     # Prettier --check
npm run test:e2e         # Playwright e2e + visual regression
npm run test:e2e:ui      # Playwright in modalità UI interattiva
```

---

## Sezioni del CV

1. **Hero / Header** — logo, nav (tab bar da `xl:`, menu hamburger sotto), lingua, theme toggle, bottone CV; hero fullscreen con parallax e marquee animato
2. **About** — bio, posizione, lingue, MBTI, disponibilità
3. **Experience** — timeline con logo, ruolo, azienda, periodo, bullet point
4. **Education** — card con logo, titolo, istituto, anno, descrizione
5. **Skills** — in pillole gli strumenti di ogni giorno, sotto un indice a colonne per gruppo (6 voci, «+N» apre le altre); logo devicons per prodotti/tecnologie reali, icona generica Lucide per le competenze concettuali; in fondo il calendario delle contribuzioni GitHub (sul telefono le ultime 26 settimane)
6. **Projects** — griglia di schede con stack e link opzionali (siti pubblici: link al dominio): in evidenza + una, poi coppie; l'ultima, se resta sola, diventa una fascia
7. **ZakStack** (`#zakstack`) — il boilerplate da cui partono i gestionali: logo animato + cosa include, link a zakstackhq.com
8. **Fuori orario** (`#personal`) — lato personale: classe '98, estetica, moto; foto accanto ai capitoli (in `src/assets/foto/galleria/`, elencate in `personal.ts`, nascoste se vuote)
9. **Contact** — CTA email + social

Il numero di ogni sezione è lo stesso nel titolo, nel menu e nel folio: chi aggiunge o toglie una sezione aggiorna `navItems` in `Header.astro` e i `.section-num` (lo controlla `tests/e2e/smoke.spec.ts`).

---

## Note Finali

- Mantenere il codice **semplice e leggibile**
- Per modificare i contenuti aggiornare solo `src/data/` senza toccare i componenti
- Testare su mobile prima di ogni commit
- Verificare il deploy su GitHub Pages dopo ogni push su `main`
