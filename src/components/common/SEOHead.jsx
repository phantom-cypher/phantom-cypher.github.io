import { useEffect } from 'react';
import { siteConfig } from '../../config/siteConfig';

/**
 * Reusable SEO and Structured Data management component.
 * Dynamically updates document title, meta description, canonical URLs,
 * Open Graph, Twitter cards, and JSON-LD structured data.
 */
export default function SEOHead({
  title,
  description,
  path = '',
  ogType = 'website',
  ogImage,
  jsonLd = null,
}) {
  const fullTitle = title 
    ? `${title} | ${siteConfig.brandName}`
    : `${siteConfig.brandName} | ${siteConfig.ownerName} - ${siteConfig.tagline}`;
    
  const metaDescription = description || siteConfig.description;
  const canonicalUrl = `${siteConfig.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
  const socialImage = ogImage || `${siteConfig.siteUrl}/og-image.jpg`;

  useEffect(() => {
    // 1. Update document title
    document.title = fullTitle;

    // Helper to safely update or create <meta> tags
    const setMetaTag = (attribute, attrValue, content) => {
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Primary Meta Tags
    setMetaTag('name', 'description', metaDescription);
    setMetaTag('name', 'robots', 'index, follow');
    setMetaTag('name', 'author', siteConfig.ownerName);

    // 3. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 4. Open Graph Tags
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', metaDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:image', socialImage);
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:site_name', siteConfig.brandName);

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', metaDescription);
    setMetaTag('name', 'twitter:image', socialImage);

    // 6. JSON-LD Structured Data
    let scriptTag = document.getElementById('route-json-ld');
    if (jsonLd) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'route-json-ld';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(jsonLd);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [fullTitle, metaDescription, canonicalUrl, ogType, socialImage, jsonLd]);

  return null;
}
