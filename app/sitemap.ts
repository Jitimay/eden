import type { MetadataRoute } from 'next';
import { catalog } from '../lib/db';
import { href, locales, paths, safeUrl, type Page } from '../lib/content';
import { absoluteUrl, languageAlternates, seoPhoto } from '../lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const data = await catalog();
  const {destinations,experiences,settings}=data;
  const entries: {page:Page;slug?:string}[] = [
    {page:'home'},...(Object.keys(paths) as (keyof typeof paths)[]).map(page=>({page})),
    ...destinations.filter(d=>d.published).map(({slug})=>({page:'destinations' as const,slug})),
    ...experiences.filter(e=>e.published && !e.demo).map(({slug})=>({page:'experiences' as const,slug}))
  ];
  return entries.flatMap(({page,slug})=>{
    const available=locales.filter(lang=>!((page==='terms' || page==='privacy') && !settings[lang][page]?.trim()));
    return available.map(lang=>{
      const entry=slug ? (page==='destinations'?destinations:experiences).find(item=>item.slug===slug) : undefined;
      const photos=entry?.photos.length ? entry.photos : [seoPhoto(data,page,slug)];
      const images=[...new Set(photos.flatMap(photo=>{
        const src=safeUrl(photo.src);
        return src ? [absoluteUrl(src)] : [];
      }))];
      const all=languageAlternates(page,slug);
      const languages=available.length===locales.length ? all : Object.fromEntries(available.map(locale=>[locale,all[locale]]));
      return {
        url:absoluteUrl(href(lang,page,slug)),
        images,
        alternates:{languages},
        priority:page==='home'?1:slug || page==='destinations' || page==='experiences' || page==='packages'?0.8:page==='terms' || page==='privacy'?0.3:0.6
      };
    });
  });
}