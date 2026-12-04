import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { catalog } from '../../../lib/db';
import { date, href, localeOf, paths, price, safeUrl, status, t, type Departure, type Entry, type Experience, type Locale, type Page, type Photo } from '../../../lib/content';
import { SubmissionForm } from '../../forms';
import { DesktopNavigation } from '../../header-navigation';
import { regions, WorldRegions } from '../../world-regions';

export const dynamic = 'force-dynamic';
type Props = {params:Promise<{lang:string;segments?:string[]}>;searchParams:Promise<Record<string,string|string[]|undefined>>};
const pageNames:Record<Page,[string,string]> = {
  home:['Accueil','Home'],experiences:['Expériences','Experiences'],private:['Voyages privés','Private trips'],
  destinations:['Découvrir le Burundi','Discover Burundi'],about:['À propos','About'],contact:['Contact','Contact'],
  terms:['Conditions de réservation','Booking terms'],privacy:['Confidentialité','Privacy']
};
function parse(lang:Locale, segments:string[]=[]):{page:Page;slug?:string} {
  const [root,slug] = segments;
  const page = !root ? 'home' : (Object.keys(paths) as (keyof typeof paths)[]).find(key => paths[key][lang === 'fr' ? 0 : 1] === root);
  if (!page || segments.length > 2 || (slug && page !== 'experiences' && page !== 'destinations')) notFound();
  return {page,slug};
}
const label = (lang:Locale,page:Page) => t(lang,...pageNames[page]);
const stock: Photo = {src:'/landscape.jpg',fr:'Lac entre des montagnes boisées',en:'Lake between forested mountains',demo:true};

const waterfall: Photo = {src:'/waterfall.jpg',fr:'Cascade entre des rochers',en:'Waterfall between rocks',demo:true};
const destinationPhoto = (slug?:string) => slug==='karera' ? waterfall : slug==='tanganyika' ? stock : undefined;

function BrandLogo({lang,agencyName,header=false}:{lang:Locale;agencyName:string;header?:boolean}) {
  return <Link href={href(lang)} className="brand-logo" aria-label={agencyName+' · '+label(lang,'home')}>
    <Image src="/eden-logo.jpg" alt="Eden Global Travels" width={500} height={500} loading={header ? 'eager' : undefined} unoptimized/>
  </Link>;
}

function Picture({photo,lang,hero=false,eager=false}:{photo:Photo;lang:Locale;hero?:boolean;eager?:boolean}) {
  const src = safeUrl(photo.src);
  if (!src) return null;
  return <figure className={hero ? 'hero-picture' : 'picture'}>
    <Image src={src} alt={photo[lang]} fill sizes={hero ? '100vw' : '(max-width: 780px) 100vw, 40vw'} loading={hero || eager ? 'eager' : undefined} fetchPriority={hero || eager ? 'high' : undefined} unoptimized={!src.startsWith('/')} />
    {photo.demo && !hero && <figcaption>{t(lang,'Photo d’illustration','Illustrative photo')}</figcaption>}
  </figure>;
}

export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {lang:raw,segments} = await params;
  const lang = localeOf(raw);
  const {page,slug} = parse(lang,segments);
  const data = await catalog();
  const entry = slug ? (page === 'experiences' ? data.experiences : data.destinations).find(item=>item.slug===slug) : undefined;
  const title = entry?.[lang].title || (page === 'home' ? data.settings.name : label(lang,page)+' | '+data.settings.name);
  const description = entry?.[lang].intro || t(lang,'Sorties et voyages privés au Burundi.','Outdoor experiences and private trips in Burundi.');
  const url = href(lang,page,slug);
  const images = [safeUrl(entry?.photos[0]?.src) || (page==='home' ? safeUrl(data.settings.gallery[0]?.src) : undefined) || (page==='home' ? '/waterfall.jpg' : '/landscape.jpg')];
  return {metadataBase:new URL(process.env.SITE_URL || 'http://localhost:3000'),title,description,
    alternates:{canonical:url,languages:{fr:href('fr',page,slug),en:href('en',page,slug)}},
    robots:entry && 'demo' in entry && entry.demo ? {index:false,follow:false} : undefined,
    openGraph:{type:'website',title,description,url,images,locale:lang==='fr'?'fr_BI':'en_GB'},twitter:{card:'summary_large_image',title,description,images}};
}

function Empty({lang}:{lang:Locale}) {
  return <div className="empty"><p>{t(lang,'Aucun départ à venir pour le moment. Envie de partir avec votre groupe ?','There are no upcoming departures right now. Want to go with your own group?')}</p><Link className="text-link" href={href(lang,'private')}>{t(lang,'Planifier un voyage privé','Plan a private trip')} ↗</Link></div>;
}

function TripCard({trip,d,lang}:{trip:Experience;d:Departure;lang:Locale}) {
  const copy = trip[lang];
  return <article className="card">
    <Picture photo={trip.photos[0] || destinationPhoto(trip.destination) || stock} lang={lang}/>
    <div className="card-body"><p className="eyebrow">{status(d,lang)}</p>
    <h3><Link href={href(lang,'experiences',trip.slug)+'?departure='+d.id}>{copy.title} ↗</Link></h3>
    <p>{date(d.starts_at,lang)}</p><p>{[copy.location,copy.duration,price(d.price_bif,lang)].filter(Boolean).join(' · ')}</p></div>
  </article>;
}

function DestinationCards({items,lang}:{items:Entry[];lang:Locale}) {
  if (!items.length) return <p>{t(lang,'Aucune destination publiée pour le moment.','No destinations are published yet.')}</p>;
  return <div className="destination-grid">{items.map(item=>{
    const photo = item.photos[0] || destinationPhoto(item.slug);
    const src = safeUrl(photo?.src);
    return <Link className="destination-tile" key={item.slug} href={href(lang,'destinations',item.slug)}>
      {src && <Image src={src} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" unoptimized={!src.startsWith('/')}/>}
      <span className="destination-arrow" aria-hidden="true">↗</span>
      <div className="destination-copy">
        <h3>{item[lang].title}</h3>
        {photo?.demo && src && <small>{t(lang,'Photo d’illustration','Illustrative photo')}</small>}
      </div>
    </Link>;
  })}</div>;
}

function DestinationPicture({item,lang}:{item:Entry;lang:Locale}) {
  const photo = item.photos[0] || destinationPhoto(item.slug);
  return photo ? <Picture photo={photo} lang={lang}/> : null;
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
  const copy = settings[lang];
  const other = lang === 'fr' ? 'en' : 'fr';
  const l = (fr:string,en:string) => t(lang,fr,en);
  const available = departures.flatMap(d => {
    const trip = experiences.find(e=>e.slug===d.experience);
    return trip ? [{d,trip}] : [];
  });
  const navLink = (item:Page) => ({href:href(lang,item),label:label(lang,item),current:page===item});
  const region = page==='private' ? regions.find(item=>item.id===query.region) : undefined;
  const groups = [
    {label:l('Explorer','Explore'),links:[navLink('experiences'),navLink('destinations'),{href:href(lang)+'#world-regions',label:l('Voyages dans le monde','Worldwide travel'),current:false}]},
    {label:l('Notre agence','Our agency'),links:[navLink('about'),navLink('contact')]}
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
  if (region) retained.set('region',region.id);
  const languageHref = retained.size ? linkLanguage+'?'+retained : linkLanguage;
  let body:React.ReactNode;

  if (page === 'home') {
    const next = available.find(({d})=>!d.closed && d.remaining>0) || available[0];
    const karera = experiences.find(item=>item.slug==='adventure-brunch-karera');
    const heroPhoto = settings.gallery[0] || waterfall;
    body = <>
      <section className="hero">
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
      <section className="section intro"><p className="eyebrow">{settings.name}</p><h2>{l('Des sorties à partager','Days out to share')}</h2><p>{copy.about || l('Eden organise des sorties au Burundi et accompagne les familles, les groupes et les partenaires dans leurs projets de voyage à travers le monde.','Eden organizes outings in Burundi and helps families, groups, and travel partners plan private trips worldwide.')}</p></section>
      {karera && <section className="section split">
        <div><p className="eyebrow">{l('Campagne passée','Past campaign')}</p><h2>{karera[lang].title}</h2></div>
        <div><p>{karera[lang].intro}</p><Link className="text-link" href={href(lang,'experiences',karera.slug)}>{l('Voir la campagne','View campaign')} ↗</Link></div>
      </section>}
      <section className="section">
        <div className="destination-heading">
          <h2>{label(lang,'destinations')}</h2>
          <Link className="text-link" href={href(lang,'destinations')}>{l('Toutes les destinations','All destinations')} ↗</Link>
        </div>
        <DestinationCards items={destinations.slice(0,6)} lang={lang}/>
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
    </nav>}{filtered.length ? <div className="cards">{filtered.map(item=><TripCard key={item.d.id} {...item} lang={lang}/>)}</div> : <Empty lang={lang}/>}</section>;
  } else if (page === 'experiences') {
    const trip = experiences.find(item=>item.slug===slug);
    if (!trip) notFound();
    const content = trip[lang];
    const dates = departures.filter(d=>d.experience===slug);
    const chosen = dates.find(d=>d.id===query.departure) || dates[0];
    const open = dates.filter(d=>!d.closed && d.remaining>0);
    body = <article className="section">
      <Link className="text-link" href={href(lang,page)}>← {label(lang,page)}</Link>
      <h1>{content.title}</h1><p className="lead">{content.intro}</p>
      <div className="split">
        <Picture photo={trip.photos[0] || destinationPhoto(trip.destination) || stock} lang={lang} eager/>
        <div className="card-body booking-summary">
          {chosen ? <><p className="eyebrow">{status(chosen,lang)}</p><h2>{date(chosen.starts_at,lang)}</h2>
          <p>{price(chosen.price_bif,lang)} {l('par personne','per person')} · {[content.location,content.duration].filter(Boolean).join(' · ')}</p>
          {content.included && <p className="multiline">{content.included}</p>}
          {open.length>0 && <a className="button solid" href="#reserve">{book}</a>}</> : <Empty lang={lang}/>}
        </div>
      </div>
      {dates.length>0 && <section className="detail"><h2>{l('Départs','Departures')}</h2><ul>{dates.map(d=><li key={d.id}>{date(d.starts_at,lang)} · {price(d.price_bif,lang)} · {status(d,lang)}</li>)}</ul></section>}
      {trip.photos.length>1 && <div className="cards">{trip.photos.slice(1).map((photo,i)=><Picture key={i} photo={photo} lang={lang}/>)}</div>}
      {details.map(([key,fr,en])=>content[key] || (key==='pickup' && safeUrl(content.map)) ? <section className="detail" key={key}><h2>{l(fr,en)}</h2><p className="multiline">{content[key]}</p>{key==='pickup' && safeUrl(content.map) && <a className="text-link" href={safeUrl(content.map)}>{l('Voir la carte','View map')} ↗</a>}</section> : null)}
      {open.length>0 && <section className="detail" id="reserve"><h2>{book}</h2><p>{l('L’équipe confirme les places et communique les modalités de paiement.','Our team confirms places and provides payment instructions.')}</p><Link href={href(lang,'terms')}>{label(lang,'terms')} ↗</Link><SubmissionForm lang={lang} kind="reservation" departures={open} initialDeparture={open.find(d=>d.id===chosen?.id)?.id}/></section>}
      {open.length>0 && <a className="mobile-book button solid" href="#reserve">{book} ↗</a>}
    </article>;
  } else if (page === 'destinations') {
    const destination = destinations.find(item=>item.slug===slug);
    if (slug && !destination) notFound();
    const related = experiences.filter(item=>item.destination===slug);
    body = <section className="section">{destination ? <>
      <Link className="text-link" href={href(lang,page)}>← {label(lang,page)}</Link>
      <h1>{destination[lang].title}</h1><p className="lead">{destination[lang].intro}</p>
      <div className="cards">{destination.photos.length ? destination.photos.map((photo,i)=><Picture key={i} photo={photo} lang={lang}/>) : <DestinationPicture item={destination} lang={lang}/>}</div>
      {related.length>0 && <section className="detail"><h2>{l('Expériences liées','Related experiences')}</h2><ul>{related.map(item=><li key={item.slug}><Link className="text-link" href={href(lang,'experiences',item.slug)}>{item[lang].title} ↗</Link></li>)}</ul></section>}
    </> : <>{title(page)}<DestinationCards items={destinations} lang={lang}/></>}</section>;
  } else if (page === 'private' || page === 'contact') {
    const contacts = [
      ['Instagram',safeUrl(settings.instagram)],['WhatsApp',safeUrl(settings.whatsapp)],
      [settings.email,settings.email ? 'mailto:'+settings.email : undefined],
      [settings.phone,settings.phone ? 'tel:'+settings.phone : undefined]
    ];
    body = <section className="section split form-page"><div>{partnership ? <h1>{partnerLink.label}</h1> : title(page)}<p className="lead">{partnership ? l('Vous représentez une agence, un voyagiste ou une communauté de voyageurs ? Parlez-nous du projet que vous aimeriez organiser au Burundi.','Represent a travel agency, tour operator, or travel community? Tell us what you’d like to organize in Burundi.') : page==='private' ? copy.private || l('Parlez-nous du voyage que vous imaginez pour votre famille, votre entreprise ou vos voyageurs, au Burundi ou à l’étranger.','Tell us about the trip you have in mind for your family, company, or travelers, in Burundi or abroad.') : copy.contact || l('Une question sur une sortie ou un voyage au Burundi ? Écrivez-nous.','Have a question about an outing or travel in Burundi? Get in touch.')}</p>
      {page==='contact' && <><div className="contact-links">{contacts.map(([name,url])=>url && <a className="text-link" key={url} href={url}>{name} ↗</a>)}</div>{settings.business && <p className="multiline">{settings.business}</p>}</>}</div><SubmissionForm key={lang+'/'+(region?.id ?? (partnership ? 'partner' : page))} lang={lang} kind={page} partner={partnership} interest={region?.name[lang]}/></section>;
  } else {
    body = <section className="section readable">{title(page)}<p className="lead multiline">{copy[page] || (page==='about' ? l('Eden organise des sorties et des voyages privés au Burundi. Contactez l’équipe pour préparer une sortie avec votre groupe.','Eden organizes outings and private trips in Burundi. Get in touch to plan a day out with your group.') : l('Ce texte sera publié après validation par l’agence.','This policy will be published once approved by the agency.'))}</p>
    <Link className="text-link" href={href(lang,'contact')}>{label(lang,'contact')} ↗</Link></section>;
  }

  return <>
    <a className="skip" href="#main">{l('Aller au contenu','Skip to content')}</a>
    <header className={page==='home' ? 'header header-home' : 'header'}><div className="header-inner">
      <BrandLogo lang={lang} agencyName={settings.name} header/>
      <DesktopNavigation key={'desktop:'+navigationKey} label={navigationLabel} groups={groups} privateTrip={privateTrip}/>
      <div className="header-actions"><Link className="language" href={languageHref} hrefLang={other} lang={other}>{other==='en'?'English':'Français'}</Link></div>
      <details className="mobile-nav" key={'mobile:'+navigationKey}><summary>Menu</summary>
        <nav aria-label={navigationLabel}>{[...groups.flatMap(group=>group.links),privateTrip].map(link=><Link key={link.href} href={link.href} aria-current={link.current?'page':undefined}>{link.label}</Link>)}</nav>
      </details>
    </div></header>
    <main id="main">{body}</main>
    <footer className="footer"><div><BrandLogo lang={lang} agencyName={settings.name}/><p>{l('Sorties et voyages privés au Burundi.','Outings and private trips in Burundi.')}</p></div>
      <nav aria-label={l('Pied de page','Footer')}>{(['contact','terms','privacy'] as const).map(item=><Link key={item} href={href(lang,item)}>{label(lang,item)}</Link>)}{safeUrl(settings.instagram) && <a href={safeUrl(settings.instagram)}>Instagram ↗</a>}</nav>
    </footer>
  </>;
}
