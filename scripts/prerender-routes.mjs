/**
 * Post-build static route HTML generator for GitHub Pages SEO.
 * Generates <route>.html (plus 404.html) in dist/ so every URL in sitemap.xml
 * returns HTTP 200 OK with route-specific title, description, canonical, and Open Graph tags.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../src/config/siteConfig.js';
import { blogArticles } from '../src/data/blogData.js';
import { projectsData } from '../src/data/projectsData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function applyRouteMeta(html, { path: routePath, title, description, ogType = 'website' }) {
  const fullTitle = `${title} | ${siteConfig.brandName}`;
  const canonicalUrl = `${siteConfig.siteUrl}${routePath}`;
  const escapedTitle = escapeHtmlAttr(fullTitle);
  const escapedDesc = escapeHtmlAttr(description);
  const escapedUrl = escapeHtmlAttr(canonicalUrl);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${escapedTitle}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escapedDesc}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escapedUrl}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${escapeHtmlAttr(ogType)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escapedUrl}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapedTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapedDesc}" />`)
    .replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${escapedUrl}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapedTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapedDesc}" />`);
}

const staticRoutes = [
  {
    path: '/about',
    title: 'About Bright Bentum Eshun | DEV CYPHER - Biography & Academic Journey',
    description: 'Learn about Bright Bentum Eshun (DEV CYPHER), a Ghana-based ICT student at the University of Cape Coast pursuing B.Ed ICT. Exploring Cybersecurity, AI, and Web Development.',
    ogType: 'profile'
  },
  {
    path: '/skills',
    title: 'Technical Skills Matrix | DEV CYPHER - Bright Bentum Eshun',
    description: 'Comprehensive and honest categorization of technical skills for Bright Bentum Eshun (DEV CYPHER). Grouped into Experienced, Actively Learning, and Beginner tiers.'
  },
  {
    path: '/projects',
    title: 'Software Projects & Open Source | DEV CYPHER - Bright Bentum Eshun',
    description: 'Explore public GitHub projects by Bright Bentum Eshun (phantom-cypher / DEV CYPHER), including P.H.A.N.T.O.M., MERRYME, PulseMeet, StrideBoard, Kith Social, and Atelier Goods.'
  },
  {
    path: '/blog',
    title: 'Technology & Engineering Blog | DEV CYPHER - Bright Bentum Eshun',
    description: 'Technical articles and explorations on Cybersecurity education, Local AI, ICT in Ghana, and modern Web Development by Bright Bentum Eshun (DEV CYPHER).'
  },
  {
    path: '/contact',
    title: 'Contact Bright Bentum Eshun | DEV CYPHER - Initialize Communication',
    description: 'Get in touch with Bright Bentum Eshun (DEV CYPHER). Connect for academic discussions, open-source collaboration, and technology inquiries in Cape Coast, Ghana.'
  }
];

const blogRoutes = blogArticles.map((article) => ({
  path: `/blog/${article.slug}`,
  title: article.title,
  description: article.summary,
  ogType: 'article'
}));

const projectRoutes = projectsData.map((project) => ({
  path: `/projects/${project.id}`,
  title: `${project.title} — ${project.subtitle}`,
  description: project.shortDescription,
  ogType: 'article'
}));

const allRoutes = [...staticRoutes, ...projectRoutes, ...blogRoutes];
const templateHtml = fs.readFileSync(templatePath, 'utf8');

for (const route of allRoutes) {
  const relativeFile = `${route.path.replace(/^\//, '')}.html`;
  const targetPath = path.join(distDir, relativeFile);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, applyRouteMeta(templateHtml, route), 'utf8');
}

fs.copyFileSync(templatePath, path.join(distDir, '404.html'));
console.log(`Prerendered ${allRoutes.length} route HTML files + 404.html in dist/`);
