import { agencyContacts, type socialPlatforms } from './agency';

export type Locale = 'fr' | 'en';
export const locales = ['fr', 'en'] as const;
export const localeOf = (value: string): Locale => value === 'en' ? 'en' : 'fr';
export const t = (lang: Locale, fr: string, en: string) => lang === 'fr' ? fr : en;
export const paths = {
  packages: ['circuits','packages'],
  experiences: ['experiences','experiences'],
  private: ['voyages-prives','private-trips'],
  destinations: ['decouvrir','discover'],
  services: ['services','services'],
  about: ['a-propos','about'],
  contact: ['contact','contact'],
  terms: ['conditions','booking-terms'],
  privacy: ['confidentialite','privacy']
} as const;
export type Page = 'home' | keyof typeof paths;
export function href(lang: Locale, page: Page = 'home', slug?: string) {
  return '/' + [lang, page === 'home' ? '' : paths[page][lang === 'fr' ? 0 : 1], slug].filter(Boolean).join('/');
}
export type Copy = Record<string, string | undefined>;
export type Photo = {src: string; fr: string; en: string; demo?: boolean};
export type Settings = Partial<Record<keyof typeof socialPlatforms,string>> & {
  id: number; name: string; email?: string; phone?: string; alternate_phone?: string; business?: string;
  fr: Copy; en: Copy; gallery: Photo[];
};
export type Entry = {slug: string; published: boolean; fr: Copy; en: Copy; photos: Photo[]};
export type Experience = Entry & {category: string; destination?: string; demo: boolean};
export type Departure = {id: string; experience: string; starts_at: string; price_bif: number; remaining: number; closed: boolean};
export const defaults: Settings = {
  id:1,
  name:'Eden Global Travels',
  ...agencyContacts,
  facebook:'https://www.facebook.com/profile.php?id=61590764172663',
  instagram:'https://www.instagram.com/traveledennow/',
  linkedin:'https://www.linkedin.com/in/eden-global-travels-92bab2386/',
  x:'https://x.com/TravelEdenNow',
  tiktok:'https://www.tiktok.com/@edenglobaltravels',
  fr:{},en:{},gallery:[]
};
export const fallbackDestinations: Entry[] = [
  {slug:'karera',published:true,photos:[],fr:{title:'Chutes de Karera',intro:'Découvrez les cascades de Karera, dans le sud-est du Burundi.'},en:{title:'Karera Falls',intro:'Discover the Karera waterfalls in southeastern Burundi.'}},
  {slug:'tanganyika',published:true,photos:[],fr:{title:'Lac Tanganyika',intro:'Explorez les rives burundaises du lac Tanganyika.'},en:{title:'Lake Tanganyika',intro:'Explore the Burundian shores of Lake Tanganyika.'}},
  {"slug": "kibira", "published": true, "fr": {"title": "Parc national de la Kibira", "intro": "Au cœur des hautes terres, la Kibira protège une vaste forêt de montagne."}, "en": {"title": "Kibira National Park", "intro": "In Burundi’s highlands, Kibira protects a large area of mountain forest."}, "photos": [{"src": "/destinations/kibira.webp", "fr": "Image d’illustration", "en": "Illustrative image", "demo": true}]},
  {"slug": "rusizi", "published": true, "fr": {"title": "Réserve de la Rusizi", "intro": "Près de Bujumbura, la Rusizi offre un paysage de rivière et de zones humides."}, "en": {"title": "Rusizi Nature Reserve", "intro": "Near Bujumbura, Rusizi is a landscape of river channels and wetlands."}, "photos": [{"src": "/destinations/rusizi.webp", "fr": "Image d’illustration", "en": "Illustrative image", "demo": true}]},
  {"slug": "ruvubu", "published": true, "fr": {"title": "Parc national de la Ruvubu", "intro": "La rivière Ruvubu traverse ce parc du nord-est du Burundi."}, "en": {"title": "Ruvubu National Park", "intro": "The Ruvubu River runs through this national park in northeastern Burundi."}, "photos": [{"src": "/destinations/ruvubu.webp", "fr": "Image d’illustration", "en": "Illustrative image", "demo": true}]},
  {"slug": "teza", "published": true, "fr": {"title": "Plantations de thé de Teza", "intro": "Les plantations de thé de Teza couvrent les collines à proximité de la Kibira."}, "en": {"title": "Teza Tea Plantations", "intro": "Teza’s tea plantations cover the hills near Kibira National Park."}, "photos": [{"src": "/destinations/teza.webp", "fr": "Image d’illustration", "en": "Illustrative image", "demo": true}]},
  {"slug": "gishora", "published": true, "fr": {"title": "Sanctuaire de Gishora", "intro": "Près de Gitega, le sanctuaire de Gishora est lié à la tradition des tambours royaux du Burundi."}, "en": {"title": "Gishora Drum Sanctuary", "intro": "Near Gitega, the Gishora sanctuary is associated with Burundi’s royal drumming tradition."}, "photos": [{"src": "/destinations/gishora.webp", "fr": "Image d’illustration", "en": "Illustrative image", "demo": true}]},
  {"slug": "gitega", "published": true, "fr": {"title": "Gitega", "intro": "La capitale du Burundi abrite le Musée national, consacré au patrimoine du pays."}, "en": {"title": "Gitega", "intro": "Burundi’s capital is home to the National Museum, which explores the country’s heritage."}, "photos": [{"src": "/destinations/gitega.webp", "fr": "Image d’illustration", "en": "Illustrative image", "demo": true}]},
  {"slug": "rwihinda", "published": true, "fr": {"title": "Lac Rwihinda", "intro": "Près de Kirundo, le lac Rwihinda fait partie des paysages humides du nord du Burundi."}, "en": {"title": "Lake Rwihinda", "intro": "Near Kirundo, Lake Rwihinda is part of the wetland landscapes of northern Burundi."}, "photos": [{"src": "/destinations/rwihinda.webp", "fr": "Image d’illustration", "en": "Illustrative image", "demo": true}]}
];
export const historical: Experience = {
  slug:'adventure-brunch-karera', category:'nature', destination:'karera', demo:false,published:true,photos:[],
  fr:{title:'Adventure Brunch aux chutes de Karera',intro:'Annoncée pour le 11 juillet 2026, cette édition proposait de découvrir les chutes de Karera autour d’un programme mêlant aventure, gastronomie, musique et culture.',location:'Chutes de Karera'},
  en:{title:'Adventure Brunch at Karera Falls',intro:'Advertised for July 11, 2026, this edition invited guests to discover Karera Falls through adventure, dining, music, and culture.',location:'Karera Falls'}
};
export const date = (value: string, lang: Locale) => new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB',{dateStyle:'long',timeStyle:'short',timeZone:'Africa/Bujumbura'}).format(new Date(value));
export const price = (value: number, lang: Locale) => new Intl.NumberFormat(lang).format(value) + ' BIF';
export const status = (d: Departure, lang: Locale) => d.closed ? t(lang,'Inscriptions closes','Booking closed') : d.remaining === 0 ? t(lang,'Complet','Sold out') : t(lang,'Places disponibles','Spots available');
export function safeUrl(value?: string) {
  if (value?.startsWith('/') && !value.startsWith('//') && !value.includes('\\')) return value;
  try { return new URL(value ?? '').protocol === 'https:' ? value : undefined; } catch { return undefined; }
}
