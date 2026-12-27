import { siteOrigin } from '../lib/site-origin';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

export default function robots():MetadataRoute.Robots {
  return {
    rules:{userAgent:'*',allow:'/',disallow:['/admin','/api','/login','/signin','/connexion']},
    sitemap:new URL('/sitemap.xml',siteOrigin()).href
  };
}