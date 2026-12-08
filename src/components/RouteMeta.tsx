import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_IMAGE,
  DEFAULT_META,
  ROUTE_META,
  SITE_NAME,
  SITE_URL,
} from '../seo/routeMeta';

const upsertMeta = (key: 'name' | 'property', value: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${value}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(key, value);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const known = ROUTE_META[path];
    const meta = known || DEFAULT_META;
    // Onbekende paden wijzen naar de homepage, zodat Google geen
    // niet-bestaande url als canonical oppakt.
    const url = known && path !== '/' ? `${SITE_URL}${path}` : `${SITE_URL}/`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertLink('canonical', url);

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', 'nl_NL');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', DEFAULT_IMAGE);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
  }, [pathname]);

  return null;
};

export default RouteMeta;
