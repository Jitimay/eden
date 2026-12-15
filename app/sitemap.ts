import { siteOrigin } from '../lib/site-origin';
import type { MetadataRoute } from 'next';
import { catalog } from '../lib/db';
import { href, locales, paths, type Page } from '../lib/content';

export const dynamic = 'force-dynamic';
export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const base = siteOrigin();
  const {destinations,experiences} = await catalog();
  const entries: {page:Page;slug?:string}[] = [
    {page:'home'},...(Object.keys(paths) as (keyof typeof paths)[]).map(page=>({page})),
    ...destinations.map(({slug})=>({page:'destinations' as const,slug})),
    ...experiences.filter(e=>!e.demo).map(({slug})=>({page:'experiences' as const,slug}))
  ];
  return entries.flatMap(({page,slug})=>locales.map(lang=>({
    url:new URL(href(lang,page,slug),base).href,
    alternates:{languages:{fr:new URL(href('fr',page,slug),base).href,en:new URL(href('en',page,slug),base).href}}
  })));
}
