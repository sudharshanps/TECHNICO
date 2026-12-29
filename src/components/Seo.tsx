import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setSingleCanonical(href: string | null) {
  // Remove any duplicate canonical tags first so every page has at most ONE canonical.
  const existing = Array.from(document.head.querySelectorAll('link[rel="canonical"]'));
  if (!href) {
    existing.forEach((node) => node.remove());
    return;
  }
  const primary = (existing[0] as HTMLLinkElement | undefined) ?? document.createElement('link');
  existing.slice(1).forEach((node) => node.remove());
  primary.setAttribute('rel', 'canonical');
  primary.setAttribute('href', href);
  if (!primary.parentNode) {
    document.head.appendChild(primary);
  }
}

export function Seo({ title, description, path = '/', image, noIndex = false }: SeoProps) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath}`;
    const imageUrl = image
      ? image.startsWith('http')
        ? image
        : `${SITE_CONFIG.domain}${image.startsWith('/') ? image : `/${image}`}`
      : `${SITE_CONFIG.domain}/assets/products/physics-lab/physics-instrument-lab-main.jpg`;

    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow, noarchive' : 'index, follow');

    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', imageUrl);

    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', imageUrl);

    setSingleCanonical(noIndex ? null : canonicalUrl);
  }, [title, description, path, image, noIndex]);

  return null;
}
