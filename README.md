# DEV CYPHER — Official Portfolio of Bright Bentum Eshun

> **"Exploring Technology. Building Digital Solutions."**

A production-ready personal portfolio and technical hub for **Bright Bentum Eshun**, an ICT undergraduate at the **University of Cape Coast (UCC)**, Ghana. The platform is designed with a premium futuristic dark aesthetic (deep navy, obsidian, cyan, and teal accents) and architected for high Google Search discoverability, semantic accessibility, and zero-bloat performance.

---

## ⚡ Core Highlights

- **Aesthetic**: Premium dark technology theme (`#05070f`, cyan `#00f2fe`, teal `#14b8a6`), subtle glassmorphism, glowing micro-accents, and clean typography (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Authenticity First**: Completely genuine presentation of skills and education. Strictly separates competencies into *Experienced / Familiar*, *Actively Learning*, and *Beginner / Exploring*. No fabricated experience or inflated titles.
- **Featured Projects**:
  - **LearnMateAI**: AI educational companion tailored for Ghanaian Senior High School (SHS) students, GES syllabi, and WAEC exam preparation.
  - **BrightAI**: Local, privacy-first AI assistant experiment running quantized language models on-device without cloud API dependencies.
  - **Curated Placeholders**: Clearly labeled upcoming research prototypes.
- **Technical Blog**: Integrated technical journal with in-depth articles on cybersecurity education, on-device AI architectures, modern React/Vite development, and Ghanaian educational technology.
- **Technical SEO & Discoverability**:
  - Dynamic route metadata (`title`, `description`, `canonical`, Open Graph, and Twitter Cards).
  - JSON-LD Structured Data (`Person`, `WebSite`, `ProfilePage`, `BlogPosting`).
  - Search crawler directives via `robots.txt` and `sitemap.xml`.
  - Semantic HTML5 landmark structure (`header`, `nav`, `main`, `article`, `section`, `footer`).

---

## 🛠️ Technology Stack

- **Framework**: React 18+
- **Bundler & Tooling**: Vite 6
- **Language**: JavaScript (ES6+ / JSX)
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router DOM 6
- **Icons**: Lucide React
- **Typography**: Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`)

---

## 🚀 Getting Started Locally

### Prerequisites

Ensure you have **Node.js** (v18 or newer recommended, tested on v26) installed.

### 1. Clone or Open the Project

Navigate to the project root:

```bash
cd dev-cypher-portfolio
```

### 2. Install Dependencies

```bash
npm install
```

*(On Windows PowerShell with script execution policies, run `npm.cmd install`)*

### 3. Start Development Server

```bash
npm run dev
```

*(Or `npm.cmd run dev`)*

The local development server will start at:
```text
http://localhost:5173/
```

### 4. Build for Production

To produce an optimized production bundle:

```bash
npm run build
```

The output will be placed in the `dist/` directory, ready to deploy.

### 5. Preview Production Build

```bash
npm run preview
```

---

## 🌐 SEO & Site Configuration

All canonical site URLs, metadata, author bio points, and contact defaults are centralized in a single configuration file:

👉 `src/config/siteConfig.js`

To customize your canonical domain (e.g., when linking your custom domain):
```javascript
export const siteConfig = {
  siteUrl: "https://yourdomain.com", // update to your live URL
  brandName: "DEV CYPHER",
  ownerName: "Bright Bentum Eshun",
  ...
};
```
Whenever `siteUrl` is updated, the canonical links and JSON-LD schemas automatically adapt across all pages.

---

## 🚢 Deployment Guide

This portfolio is a static SPA that requires no server backend and can be hosted for free on any modern hosting provider:

### Deploy to Vercel
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Select your repository.
4. Framework Preset: **Vite** (detected automatically).
5. Add a `vercel.json` if needed for SPA fallback rewrites:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
6. Click **Deploy**.

### Deploy to Netlify
1. Connect your repository on [Netlify](https://netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add a `_redirects` file in `public/` containing:
   ```text
   /*    /index.html   200
   ```
5. Click **Deploy Site**.

### Deploy to GitHub Pages
1. Install `gh-pages`: `npm install -D gh-pages`
2. Update `vite.config.js` with your repo base if necessary.
3. Run `npm run build` and deploy the `dist/` branch.

---

## 📄 License & Attribution

Created with pride by **Bright Bentum Eshun** under the **DEV CYPHER** brand.
Educational and open-source contributions are welcome.
