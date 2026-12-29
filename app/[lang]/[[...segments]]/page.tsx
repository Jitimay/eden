import { Gallery } from '../../eden-gallery';
import { BookingSelection, BookingSummary, DepartureList } from '../../booking-selection';
import { PackageList } from '../../package-list';
import { packages } from '../../../lib/packages';
import { siteOrigin } from '../../../lib/site-origin';
import { absoluteUrl, getSeo, languageAlternates, photoAlt, serializeJsonLd, structuredData } from '../../../lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { agencyCopy, services, socialPlatforms, travelBenefits } from '../../../lib/agency';
import { catalog } from '../../../lib/db';
import { burundiPhoto, burundiPhotos } from '../../../lib/destination-photos';
import { date, href, localeOf, paths, price, safeUrl, status, t, type Departure, type Entry, type Experience, type Locale, type Page, type Photo } from '../../../lib/content';
import { SubmissionForm } from '../../forms';
import { DesktopNavigation } from '../../header-navigation';
import { MobileNavigation } from '../../mobile-navigation';
import { regions, WorldRegions } from '../../world-regions';

export const dynamic = 'force-dynamic';
type Props = {params:Promise<{lang:string;segments?:string[]}>;searchParams:Promise<Record<string,string|string[]|undefined>>};
const pageNames:Record<Page,[string,string]> = {
  home:['Accueil','Home'],experiences:['Expériences','Experiences'],private:['Voyages privés','Private trips'],
  destinations:['Découvrir le Burundi','Discover Burundi'],about:['À propos','About'],contact:['Contact','Contact'],
  packages:['Circuits pour deux','Tours for two'],
  services:['Nos services','Our Services'],
  terms:['Conditions de réservation','Booking terms'],privacy:['Confidentialité','Privacy']
};
function parse(lang:Locale, segments:string[]=[]):{page:Page;slug?:string} {
  const [root,slug] = segments;
  const page = !root ? 'home' : (Object.keys(paths) as (keyof typeof paths)[]).find(key => paths[key][lang === 'fr' ? 0 : 1] === root);
  if (!page || segments.length > 2 || (slug && page !== 'experiences' && page !== 'destinations')) notFound();
  return {page,slug};
}
const label = (lang:Locale,page:Page) => t(lang,...pageNames[page]);
const officeMapUrl = 'https://maps.app.goo.gl/ywBSf56wWcktF15EA';
const stock: Photo = {src:'/landscape.jpg',fr:'Lac entre des montagnes boisées',en:'Lake between forested mountains',demo:true};

const waterfall: Photo = {src:'/destinations/karera.webp',fr:'Chutes de Karera au Burundi',en:'Karera Falls in Burundi'};
const destinationPhoto = (slug?:string) => burundiPhoto(slug);

function BrandLogo({lang,agencyName,header=false}:{lang:Locale;agencyName:string;header?:boolean}) {
  return <Link href={href(lang)} className="brand-logo" aria-label={agencyName+' · '+label(lang,'home')}>
    <Image src="/eden-logo.png" alt={t(lang,'Logo de ','Logo of ')+agencyName} width={2748} height={1625} sizes={header ? '(max-width: 700px) 33vw, 160px' : '136px'} loading={header ? 'eager' : 'lazy'} fetchPriority={header ? 'low' : undefined}/>
  </Link>;
}

function Picture({photo,lang,hero=false,eager=false,fallback}:{photo:Photo;lang:Locale;hero?:boolean;eager?:boolean;fallback?:string}) {
  const src = safeUrl(photo.src);
  if (!src) return null;
  return <figure className={hero ? 'hero-picture' : 'picture'}>
    <Image src={src} alt={photoAlt(photo,lang,fallback)} fill sizes={hero ? '100vw' : '(max-width: 780px) 100vw, 40vw'} loading={hero || eager ? 'eager' : 'lazy'} fetchPriority={hero || eager ? 'high' : undefined} unoptimized={!src.startsWith('/')} />
    {photo.demo && !hero && <figcaption>{t(lang,'Photo d’illustration','Illustrative photo')}</figcaption>}
  </figure>;
}

export async function generateMetadata({params,searchParams}:Props):Promise<Metadata> {
  const {lang:raw,segments} = await params;
  const lang = localeOf(raw);
  const {page,slug} = parse(lang,segments);
  const data = await catalog();
  const seo = getSeo(data,lang,page,slug,await searchParams);
  const {title,description,url,entry} = seo;
  if (slug && !entry) notFound();
  const images = [{url:absoluteUrl(seo.image),alt:seo.imageAlt}];
  const unpublishedPolicy = (page==='terms' || page==='privacy') && !data.settings[lang][page]?.trim();
  const demo = Boolean(entry && 'demo' in entry && entry.demo);
  return {metadataBase:new URL(siteOrigin()),title,description,
    alternates:{canonical:url,languages:languageAlternates(page,slug)},
    robots:demo ? {index:false,follow:false} : unpublishedPolicy ? {index:false,follow:true} :
      {index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},
    openGraph:{type:'website',title,description,url,images,siteName:data.settings.name,locale:lang==='fr'?'fr_BI':'en_GB',alternateLocale:lang==='fr'?['en_GB']:['fr_BI']},
    twitter:{card:'summary_large_image',title,description,images,site:twitterSite(data.settings.x)}};
}

function twitterSite(value?:string) {
  try {
    const url=new URL(value ?? '');
    if (!['x.com','www.x.com','twitter.com','www.twitter.com'].includes(url.hostname)) return undefined;
    const handle=url.pathname.split('/').filter(Boolean)[0];
    return handle && /^[A-Za-z0-9_]{1,15}$/.test(handle) ? '@'+handle : undefined;
  } catch { return undefined; }
}

function ServiceList({lang,items=services,topLevel=false}:{lang:Locale;items?:typeof services;topLevel?:boolean}) {
  const Heading=topLevel ? 'h2' : 'h3';
  return <ul className="service-list">{items.map(service=>{
    const [name,description] = service[lang];
    return <li key={service.id}>
      <Link className="service-row" href={href(lang,'contact')+'?service='+service.id}>
        <Heading>{name}</Heading>
        <p>{description}</p>
        <span className="service-action">{t(lang,'Faire une demande','Send an inquiry')} <span aria-hidden="true">↗</span></span>
      </Link>
    </li>;
  })}</ul>;
}

function Empty({lang}:{lang:Locale}) {
  return <div className="empty"><p>{t(lang,'Aucun départ à venir pour le moment. Envie de partir avec votre groupe ?','There are no upcoming departures right now. Want to go with your own group?')}</p><Link className="text-link" href={href(lang,'private')}>{t(lang,'Planifier un voyage privé','Plan a private trip')} ↗</Link></div>;
}

function TripCard({trip,d,lang,eager=false,topLevel=false}:{trip:Experience;d:Departure;lang:Locale;eager?:boolean;topLevel?:boolean}) {
  const copy = trip[lang];
  const Heading=topLevel ? 'h2' : 'h3';
  return <article className="card">
    <Picture photo={trip.photos[0] || destinationPhoto(trip.destination) || stock} lang={lang} eager={eager} fallback={copy.title}/>
    <div className="card-body"><p className="eyebrow">{status(d,lang)}</p>
    <Heading><Link href={href(lang,'experiences',trip.slug)+'?departure='+d.id}>{copy.title} ↗</Link></Heading>
    <p>{date(d.starts_at,lang)}</p><p>{[copy.location,copy.duration,price(d.price_bif,lang)].filter(Boolean).join(' · ')}</p></div>
  </article>;
}

function DestinationCards({items,lang,eager=false}:{items:Entry[];lang:Locale;eager?:boolean}) {
  const Heading=eager ? 'h2' : 'h3';
  if (!items.length) return <p>{t(lang,'Aucune destination publiée pour le moment.','No destinations are published yet.')}</p>;
  return <div className="destination-grid">{items.map((item,i)=>{
    const photo = item.photos[0] || destinationPhoto(item.slug);
    const src = safeUrl(photo?.src);
    return <Link className="destination-tile" key={item.slug} href={href(lang,'destinations',item.slug)}>
      {src && photo && <Image src={src} alt={photoAlt(photo,lang,item[lang].title)} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" unoptimized={!src.startsWith('/')} loading={eager && i<3 ? 'eager' : 'lazy'} fetchPriority={eager && i===0 ? 'high' : undefined}/>}
      <span className="destination-arrow" aria-hidden="true">↗</span>
      <div className="destination-copy">
        <Heading>{item[lang].title}</Heading>
        {photo?.demo && src && <small>{t(lang,'Photo d’illustration','Illustrative photo')}</small>}
      </div>
    </Link>;
  })}</div>;
}

function DestinationPicture({item,lang}:{item:Entry;lang:Locale}) {
  const photo = item.photos[0] || destinationPhoto(item.slug);
  return photo ? <Picture photo={photo} lang={lang} eager fallback={item[lang].title}/> : null;
}

const details = [
  ['itinerary','Itinéraire','Itinerary'],['pickup','Point de rendez-vous','Meeting point'],
  ['transport','Transport','Transport'],['included','Ce qui est inclus','What’s included'],['extras','À prévoir en supplément','Extra costs'],
  ['bring','À emporter','What to bring'],['cancellation','Annulation','Cancellation']
] as const;

export default async function PublicPage({params,searchParams}:Props) {
  const {lang:raw,segments} = await params;
  const lang = localeOf(raw);
  const {page,slug} = parse(lang,segments);
  const query = await searchParams;
  const {settings,destinations,experiences,departures} = await catalog();
  const emailFallback = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? undefined : settings.email;
  const copy = settings[lang];
  const agency = agencyCopy[lang];
  const l = (fr:string,en:string) => t(lang,fr,en);
  const socialLinks = (Object.keys(socialPlatforms) as (keyof typeof socialPlatforms)[]).flatMap(platform=>{
    const url = safeUrl(settings[platform]);
    return url ? [[socialPlatforms[platform],url] as const] : [];
  });
  const officeLinks = [
    ...[settings.phone,settings.alternate_phone].filter((number):number is string=>Boolean(number)).map(number=>[number,'tel:'+number.replace(/[^+\d]/g,'')] as const),
    settings.email ? [settings.email,'mailto:'+settings.email] as const : null,
    [l('Ouvrir dans Google Maps','Open in Google Maps'),officeMapUrl] as const
  ].filter(link=>link!==null);

  const service = page==='contact' ? services.find(item=>item.id===query.service) : undefined;
  const other = lang === 'fr' ? 'en' : 'fr';
  const available = departures.flatMap(d => {
    const trip = experiences.find(e=>e.slug===d.experience);
    return trip ? [{d,trip}] : [];
  });
  const navLink = (item:Page) => ({href:href(lang,item),label:label(lang,item),current:page===item});
  const region = page==='private' ? regions.find(item=>item.id===query.region) : undefined;
  const tour = page==='private' ? packages.find(item=>item.id===query.package) : undefined;
  const featuredDestinations = [...destinations].sort((a,b)=>{
    const priority = (item:Entry)=>Number(item.slug==='gitega' || item.slug==='rusizi');
    return priority(b)-priority(a);
  }).slice(0,6);
  const groups = [
    {label:l('Explorer','Explore'),links:[navLink('experiences'),navLink('packages'),navLink('destinations'),{href:href(lang)+'#world-regions',label:l('Voyages dans le monde','Worldwide travel'),current:false}]},
    {label:l('Notre agence','Our agency'),links:[navLink('about'),navLink('services'),navLink('contact')]}
  ];
  const privateTrip = {...navLink('private'),current:page==='private' && query.group!=='partner'};
  const partnership = page==='private' && query.group==='partner';
  const partnerLink = {href:privateTrip.href+'?group=partner',label:l('Partenariats','Partnerships'),current:partnership};
  groups[1].links.push(partnerLink);
  const navigationLabel = l('Navigation principale','Main navigation');
  const navigationKey = href(lang,page,slug);
  const privateAction = l('Planifier un voyage privé','Plan a private trip');
  const book = l('Réserver une place','Reserve a spot');
  const title = (page:Page) => <h1>{label(lang,page)}</h1>;
  const linkLanguage = href(other,page,slug);
  const retained = new URLSearchParams();
  for (const key of ['departure','type']) if (typeof query[key] === 'string') retained.set(key,query[key]);
  if (partnership) retained.set('group','partner');
  if (tour) retained.set('package',tour.id);
  if (region) retained.set('region',region.id);
  if (service) retained.set('service',service.id);
  const languageHref = retained.size ? linkLanguage+'?'+retained : linkLanguage;
  let body:React.ReactNode;

  if (page === 'home') {
    const next = available.find(({d})=>!d.closed && d.remaining>0) || available[0];
    const karera = experiences.find(item=>item.slug==='adventure-brunch-karera');
    const heroPhoto = settings.gallery[0] || waterfall;
    body = <>
      <section className={heroPhoto.src===waterfall.src ? 'hero hero-karera' : 'hero'}>
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">{l('BURUNDI · SORTIES & VOYAGES','BURUNDI · EXPERIENCES & TRIPS')}</p>
          <h1>{copy.hero || l('Le Burundi, au grand air.','Burundi, out in the open.')}</h1>
          <p>{copy.tagline || l('Des chutes de Karera aux rives du Tanganyika, partez à la découverte du Burundi avec Eden.','From Karera Falls to the shores of Lake Tanganyika, explore Burundi with Eden.')}</p>
          <div className="actions"><Link className="button solid" href={href(lang,'experiences')}>{l('Explorer les prochaines sorties','Explore upcoming experiences')} <span aria-hidden>↗</span></Link>
          <Link className="button quiet" href={href(lang,'private')}>{privateAction} <span aria-hidden>↗</span></Link></div>
        </div>
        <Picture photo={heroPhoto} lang={lang} hero/>
        {heroPhoto.demo && <small className="hero-credit">{l('Photo d’illustration','Illustrative photo')}</small>}
      </section>
      <section className="section split"><div><p className="eyebrow">{l('Le calendrier','The calendar')}</p><h2>{l('Prochain départ','Next departure')}</h2></div>{next ? <TripCard {...next} lang={lang}/> : <Empty lang={lang}/>}</section>
      <section className="section split eden-intro"><div>
        <p className="eyebrow">{copy.motto || agency.motto}</p>
        <h2>{copy.gateway || agency.gateway}</h2><p>{copy.about || agency.about}</p>
        <Link className="text-link" href={href(lang,'about')}>{label(lang,'about')} ↗</Link></div>
        <Gallery lang={lang} items={['office']}/>
      </section>
      <section className="section">
        <h2>{label(lang,'services')}</h2>
        <ServiceList lang={lang} items={services.slice(0,2)}/>
        <div className="actions"><Link className="button quiet" href={href(lang,'services')}>
          {l('Voir plus','See more')}<span className="sr-only"> {l('de services','services')}</span><span aria-hidden="true">↗</span>
        </Link></div>
      </section>
      <PackageList lang={lang} featured/>
      {karera && <section className="section split">
        <div><p className="eyebrow">{l('Campagne passée','Past campaign')}</p><h2>{karera[lang].title}</h2></div>
        <div><p>{karera[lang].intro}</p><Link className="text-link" href={href(lang,'experiences',karera.slug)}>{l('Voir la campagne','View campaign')} ↗</Link></div>
      </section>}
      <section className="section">
        <div className="destination-heading">
          <h2>{label(lang,'destinations')}</h2>
          <Link className="text-link" href={href(lang,'destinations')}>{l('Toutes les destinations','All destinations')} ↗</Link>
        </div>
        <DestinationCards items={featuredDestinations} lang={lang}/>
      </section>
      <section className="section">
        <p className="eyebrow">{l('Vie de l’agence','Agency events')}</p>
        <h2>{l('Eden en action','Eden in Action')}</h2>
        <Gallery lang={lang} items={['press','athletes','volleyball']}/>
        <div className="actions"><Link className="text-link" href={href(lang,'about')+'#events'}>{l('Les événements en images','Explore our events')} →</Link></div>
      </section>
      <WorldRegions lang={lang}/>
      {settings.gallery.length>0 && <section className="section"><h2>{l('Sorties passées','Past outings')}</h2><div className="cards">{settings.gallery.map((photo,i)=><Picture key={i} photo={photo} lang={lang}/>)}</div></section>}
    </>;
  } else if (page === 'experiences' && !slug) {
    const categories = [...new Set(available.map(({trip})=>trip.category))].sort();
    const type = typeof query.type === 'string' && categories.includes(query.type) ? query.type : '';
    const filtered = available.filter(({trip})=>!type || trip.category===type);
    body = <section className="section">{title(page)}{categories.length>1 && <nav className="filters" aria-label={l('Type d’expérience','Experience type')}>
      <Link aria-current={!type ? 'page' : undefined} href={href(lang,page)}>{l('Toutes','All')}</Link>
      {categories.map(category=><Link key={category} aria-current={type===category ? 'page' : undefined} href={href(lang,page)+'?type='+encodeURIComponent(category)}>{category==='nature' ? l('Nature','Nature') : category}</Link>)}
    </nav>}{filtered.length ? <div className="cards">{filtered.map((item,i)=><TripCard key={item.d.id} {...item} lang={lang} eager={i<3} topLevel/>)}</div> : <Empty lang={lang}/>}</section>;
  } else if (page === 'experiences') {
    const trip = experiences.find(item=>item.slug===slug);
    if (!trip) notFound();
    const content = trip[lang];
    const dates = departures.filter(d=>d.experience===slug);
    const open = dates.filter(d=>!d.closed && d.remaining>0);
    const chosen = dates.find(d=>d.id===query.departure) || open[0] || dates[0];
    body = <BookingSelection key={slug+'/'+(chosen?.id ?? '')} initial={chosen?.id}><article className="section">
      <Link className="text-link" href={href(lang,page)}>← {label(lang,page)}</Link>
      <h1>{content.title}</h1><p className="lead">{content.intro}</p>
      <div className="split">
        <Picture photo={trip.photos[0] || destinationPhoto(trip.destination) || stock} lang={lang} eager fallback={content.title}/>
        <BookingSummary lang={lang} dates={dates} content={content} book={book} empty={<Empty lang={lang}/>}/>
      </div>
      {slug==='adventure-brunch-karera' && <section className="detail">
        <h2>{l('Les coulisses de la campagne','Behind the campaign')}</h2>
        <p>{l('Rencontre avec la presse et séance de signature autour d’Adventure Brunch Karera.','A press event and signing for Adventure Brunch Karera.')}</p>
        <Gallery lang={lang} items={['press','signing']}/>
      </section>}
      {dates.length>0 && <section className="detail"><h2>{l('Départs','Departures')}</h2><DepartureList lang={lang} dates={dates}/></section>}
      {trip.photos.length>1 && <div className="cards">{trip.photos.slice(1).map((photo,i)=><Picture key={i} photo={photo} lang={lang} fallback={content.title}/>)}</div>}
      {details.map(([key,fr,en])=>content[key] || (key==='pickup' && safeUrl(content.map)) ? <section className="detail" key={key}><h2>{l(fr,en)}</h2><p className="multiline">{content[key]}</p>{key==='pickup' && safeUrl(content.map) && <a className="text-link" href={safeUrl(content.map)}>{l('Voir la carte','View map')} ↗</a>}</section> : null)}
      {open.length>0 && <section className="detail" id="reserve"><h2>{book}</h2><p>{l('L’équipe confirme les places et communique les modalités de paiement.','Our team confirms places and provides payment instructions.')}</p><Link href={href(lang,'terms')}>{label(lang,'terms')} ↗</Link><SubmissionForm key={lang+'/'+(chosen?.id ?? '')} lang={lang} kind="reservation" departures={open}/></section>}
      {open.length>0 && <a className="mobile-book button solid" href="#reserve">{book} ↗</a>}
    </article></BookingSelection>;
  } else if (page === 'packages') {
    body = <PackageList lang={lang}/>;
  } else if (page === 'destinations') {
    const destination = destinations.find(item=>item.slug===slug);
    if (slug && !destination) notFound();
    const related = experiences.filter(item=>item.destination===slug);
    body = <section className="section">{destination ? <>
      <Link className="text-link" href={href(lang,page)}>← {label(lang,page)}</Link>
      <h1>{destination[lang].title}</h1><p className="lead">{destination[lang].intro}</p>
      <div className="cards">{destination.photos.length ? destination.photos.map((photo,i)=>i===0 ? <DestinationPicture key={i} item={destination} lang={lang}/> : <Picture key={i} photo={photo} lang={lang} fallback={destination[lang].title}/>) : <DestinationPicture item={destination} lang={lang}/>}</div>
      {related.length>0 && <section className="detail"><h2>{l('Expériences liées','Related experiences')}</h2><ul>{related.map(item=><li key={item.slug}><Link className="text-link" href={href(lang,'experiences',item.slug)}>{item[lang].title} ↗</Link></li>)}</ul></section>}
    </> : <>{title(page)}<DestinationCards items={destinations} lang={lang} eager/></>}</section>;
  } else if (page === 'about') {
    body = <article className="section">
      <p className="eyebrow">{copy.motto || agency.motto}</p>
      {title(page)}
      <h2>{copy.gateway || agency.gateway}</h2>
      <div className="split eden-intro"><p className="lead multiline">{copy.about || agency.about}</p>
        <Gallery lang={lang} items={['team']} eager/>
      </div>
      <section className="detail" id="events">
        <h2>{l('Eden en action','Eden in Action')}</h2>
        <p className="eyebrow">{l('Tournoi de beach-volley','Beach volleyball tournament')}</p>
        <Gallery lang={lang} items={['beach','athletes','volleyball']}/>
        <h3 className="eden-sub">{l('Signature et remise de distinction','Signing and award presentation')}</h3>
        <Gallery lang={lang} items={['signing','award']}/>
      </section>
      <section className="detail">
        <h2>{l('Pourquoi voyager avec nous','Why travel with us')}</h2>
        <ul className="agency-cards">{travelBenefits.map(benefit=>{
          const [name,description] = benefit[lang];
          return <li key={name}><h3>{name}</h3><p>{description}</p></li>;
        })}</ul>
      </section>
      <section className="detail"><h2>{l('Notre vision','Our Vision')}</h2><p className="lead multiline">{copy.vision || agency.vision}</p></section>
      <div className="actions">
        <Link className="button solid" href={href(lang,'services')}>{label(lang,'services')}</Link>
        <Link className="button quiet" href={href(lang,'contact')}>{l('Contactez-nous','Contact us')}</Link>
      </div>
    </article>;
  } else if (page === 'services') {
    body = <section className="section">{title(page)}<ServiceList lang={lang} topLevel/></section>;
  } else if (page === 'contact') {
    body = <section className="section contact-page">
      <header className="contact-intro">
        {title(page)}
        <p className="lead">{copy.contact || l('Parlez-nous du service ou du voyage qui vous intéresse.','Tell us about the service or trip you’re interested in.')}</p>
      </header>
      <div className="contact-layout">
        <section className="contact-message">
          <h2>{l('Écrivez-nous','Send us a message')}</h2>
          <SubmissionForm emailFallback={emailFallback} key={lang+'/'+(service?.id ?? page)} lang={lang} kind="contact" subject={service?.[lang][0]}/>
        </section>
        <aside className="contact-office">
          <h2>{l('Notre agence','Our office')}</h2>
          <address className="agency-address">
            <strong>{settings.name}</strong>
            {settings.business && <p className="multiline">{settings.business}</p>}
            <div className="contact-direct">
              {officeLinks.filter(([,url])=>url!==officeMapUrl).map(([name,url])=><a key={url} href={url}>{name}</a>)}
            </div>
          </address>
          {socialLinks.length>0 && <nav className="contact-social" aria-label={l('Réseaux sociaux','Social media')}>
            {socialLinks.map(([name,url])=><a key={name} href={url}>{name} <span aria-hidden="true">↗</span></a>)}
          </nav>}
        </aside>
      </div>
      <section className="contact-location">
        <div className="destination-heading">
          <h2>{l('Nous trouver','Find us')}</h2>
          <a className="button quiet" href={officeMapUrl}>{l('Ouvrir dans Google Maps','Open in Google Maps')} <span aria-hidden="true">↗</span></a>
        </div>
        <iframe className="contact-map" title={l('Carte du bureau Eden Global Travels','Map of the Eden Global Travels office')}
          src="https://www.google.com/maps?q=-3.3873583%2C29.3600814&amp;z=17&amp;output=embed"
          loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
      </section>
    </section>;
  } else if (page === 'private') {
    body = <section className="section split form-page">
      <div>
        {partnership ? <h1>{partnerLink.label}</h1> : title(page)}
        <p className="lead">{partnership
          ? l('Vous représentez une agence, un voyagiste ou une communauté de voyageurs ? Parlez-nous du projet que vous aimeriez organiser au Burundi.','Represent a travel agency, tour operator, or travel community? Tell us what you’d like to organize in Burundi.')
          : copy.private || l('Parlez-nous du voyage que vous imaginez pour votre famille, votre entreprise ou vos voyageurs, au Burundi ou à l’étranger.','Tell us about the trip you have in mind for your family, company, or travelers, in Burundi or abroad.')}</p>
      </div>
      <SubmissionForm emailFallback={emailFallback} key={lang+'/'+(tour?.id ?? region?.id ?? (partnership ? 'partner' : page))} lang={lang} kind="private" partner={partnership} interest={tour?.name ?? region?.name[lang]} initialGuests={tour ? 2 : 1}/>
    </section>;
  } else {
    body = <section className="section readable">{title(page)}<p className="lead multiline">{copy[page] || l('Ce texte sera publié après validation par l’agence.','This policy will be published once approved by the agency.')}</p>
    <Link className="text-link" href={href(lang,'contact')}>{label(lang,'contact')} ↗</Link></section>;
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(structuredData({settings,destinations,experiences,departures},lang,page,slug,query))}}/>
    <a className="skip" href="#main">{l('Aller au contenu','Skip to content')}</a>
    <header className={page==='home' ? 'header header-home' : 'header'}><div className="header-inner">
      <BrandLogo lang={lang} agencyName={settings.name} header/>
      <DesktopNavigation key={'desktop:'+navigationKey} label={navigationLabel} groups={groups} privateTrip={privateTrip}/>
      <div className="header-actions"><Link className="language" href={languageHref} hrefLang={other} lang={other}>{other==='en'?'English':'Français'}</Link></div>
      <MobileNavigation key={'mobile:'+navigationKey} label={navigationLabel} groups={groups} privateTrip={privateTrip}/>
    </div></header>
    <main id="main">{body}</main>
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-main">
          <section className="footer-brand">
            <div className="footer-identity">
              <BrandLogo lang={lang} agencyName={settings.name}/>
              <strong>{settings.name}</strong>
            </div>
            <p>{copy.signature || agency.signature}</p>
          </section>
          <section>
            <h2 className="footer-heading">{l('Contactez-nous','Contact us')}</h2>
            <address className="agency-address footer-contact">
              {settings.business && <span className="multiline">{settings.business}</span>}
              {officeLinks.map(([name,url])=><a key={url} href={url}>{name}</a>)}
            </address>
          </section>
          <nav className="footer-navigation" aria-labelledby="footer-navigation-title">
            <h2 className="footer-heading" id="footer-navigation-title">{l('Liens utiles','Useful links')}</h2>
            <ul>
              {(['services','packages','contact','terms','privacy'] as const).map(item=><li key={item}><Link href={href(lang,item)}>{label(lang,item)}</Link></li>)}
            </ul>
          </nav>
        </div>
        {socialLinks.length>0 && <nav className="footer-social" aria-labelledby="footer-social-title">
          <h2 className="footer-heading" id="footer-social-title">{l('Suivez Eden','Follow Eden')}</h2>
          <ul>{socialLinks.map(([name,url])=><li key={name}><a href={url}>{name} <span aria-hidden="true">↗</span></a></li>)}</ul>
        </nav>}
        <details className="footer-photo-credit">
          <summary>{l('Crédits photo','Photo credits')}</summary>
          <p>{l('Photos provenant de Wikimedia Commons, redimensionnées et converties au format WebP.','Photos from Wikimedia Commons, resized and converted to WebP.')}</p>
          <ul>{Object.entries(burundiPhotos).map(([slug,photo])=><li key={slug}><a href={photo.source}>{photo[lang]}</a> — {photo.artist}, <a href={photo.licenseUrl}>{photo.license}</a></li>)}</ul>
        </details>
      </div>
    </footer>
  </>;
}
