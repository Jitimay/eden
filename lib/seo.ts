import { agencyCopy, services, socialPlatforms } from './agency';
import { href, safeUrl, t, type Departure, type Entry, type Experience, type Locale, type Page, type Photo, type Settings } from './content';
import { burundiPhoto } from './destination-photos';
import { packages } from './packages';
import { siteOrigin } from './site-origin';

export type SeoData = {settings:Settings;destinations:Entry[];experiences:Experience[];departures:Departure[]};

export const pageSeo:Record<Locale,Record<Page,[string,string]>> = {
  fr:{
    home:['Eden Global Travels | Agence de voyages au Burundi',"Préparez votre voyage au Burundi avec Eden Global Travels à Bujumbura : circuits, billets d’avion, assistance visa, hôtels et voyages entièrement sur mesure."],
    experiences:['Excursions et sorties au Burundi | Eden Global Travels',"Consultez les prochaines excursions au Burundi avec Eden Global Travels. Comparez les dates, les itinéraires et les tarifs, puis réservez votre place."],
    private:['Voyages privés sur mesure au Burundi | Eden Global Travels',"Organisez un voyage privé sur mesure au Burundi ou à l’étranger avec Eden Global Travels. Indiquez vos dates souhaitées et demandez votre devis personnalisé."],
    destinations:['Découvrir le Burundi et ses sites | Eden Global Travels',"Explorez les plus beaux sites du Burundi : chutes de Karera, lac Tanganyika, parcs nationaux et patrimoine culturel. Préparez votre prochaine visite avec nous."],
    about:['À propos de notre agence à Bujumbura | Eden Global Travels',"Rencontrez l’équipe d’Eden Global Travels, agence de voyage basée à Bujumbura. Découvrez notre vision, nos engagements et les événements que nous organisons."],
    contact:['Contacter Eden Global Travels à Bujumbura, Burundi',"Contactez Eden Global Travels à Bujumbura pour préparer votre voyage. Retrouvez notre adresse, nos coordonnées et envoyez votre demande à notre équipe."],
    packages:['Circuits pour deux au Burundi | Eden Global Travels',"Découvrez nos circuits de deux jours au Burundi pour deux personnes, avec transferts et hébergement. Choisissez votre escapade et demandez votre devis."],
    services:['Services de voyage au Burundi | Eden Global Travels',"Billets d’avion, circuits, assistance visa, réservation d’hôtels et assistance voyage : découvrez tous les services d’Eden Global Travels à Bujumbura."],
    terms:['Conditions de réservation | Eden Global Travels Burundi',"Consultez les conditions de réservation d’Eden Global Travels avant de réserver une excursion au Burundi, et contactez notre équipe pour toute question."],
    privacy:['Politique de confidentialité | Eden Global Travels',"Découvrez comment Eden Global Travels traite vos données personnelles lors de vos réservations et demandes de voyage, et comment contacter notre agence."]
  },
  en:{
    home:['Eden Global Travels | Travel Agency in Burundi, Africa',"Plan your trip to Burundi with Eden Global Travels in Bujumbura. Discover tours, flights, visa assistance, hotel bookings and tailor-made journeys abroad."],
    experiences:['Tours and upcoming trips in Burundi | Eden Global Travels',"Browse upcoming trips in Burundi with Eden Global Travels. Compare departure dates, itineraries and prices, then reserve your place on your next outing."],
    private:['Tailor-made private trips | Eden Global Travels Burundi',"Plan a tailor-made private trip in Burundi or abroad with Eden Global Travels. Tell us about your dates and interests and request a personalised quote."],
    destinations:['Discover Burundi and its destinations | Eden Global Travels',"Explore the landscapes and culture of Burundi, from Karera Falls and Lake Tanganyika to national parks. Plan your next visit with Eden Global Travels."],
    about:['About our travel agency in Bujumbura | Eden Global Travels',"Meet the team at Eden Global Travels, a travel agency based in Bujumbura. Learn about our vision, our approach to travel and the events we organise here."],
    contact:['Contact Eden Global Travels in Bujumbura | Burundi',"Contact Eden Global Travels in Bujumbura to plan your trip. Find our office address and contact details, or send your travel questions to our team today."],
    packages:['Two-day tours for two in Burundi | Eden Global Travels',"Discover our two-day tours in Burundi for two people, including transfers and accommodation. Choose your getaway and request a personal quote from our team."],
    services:['Travel services in Bujumbura | Eden Global Travels',"Explore Eden Global Travels services in Bujumbura: air tickets, tours, visa assistance, hotel reservations and travel support for your next journey abroad."],
    terms:['Booking terms and conditions | Eden Global Travels',"Read the booking terms of Eden Global Travels before reserving an excursion or a trip in Burundi, and contact our team if you have any further questions."],
    privacy:['Privacy policy and personal data | Eden Global Travels',"Learn how Eden Global Travels handles your personal data when you make a reservation or send a travel inquiry, and how to contact our agency in Bujumbura."]
  }
};

export const cleanText = (value?:string | null) => (value ?? '').replace(/\s+/g,' ').trim();
const length = (value:string) => [...value].length;
const titleFits = (value:string) => length(value)>=50 && length(value)<=60;
const descriptionFits = (value:string) => length(value)>=150 && length(value)<=160;
const trimEnd = (value:string) => value.replace(/[\s,;:–—-]+$/u,'');
const sentence = (value?:string | null) => {
  const text=cleanText(value);
  if(!text)return '';
  return /[.!?…]$/u.test(text) ? text : trimEnd(text)+'.';
};
const dangling=/(?:^|\s)(?:de|du|des|la|le|les|à|au|aux|et|en|un|une|pour|avec|sur|dans|the|of|and|to|in|at|a|an|for|with|on|or|ou|par|your|votre|vos|d’|l’)$/iu;

export function absoluteUrl(path:string) {
  return new URL(path,siteOrigin()).href;
}

export function fitTitle(value:string,lang:Locale,brand:string,kind:'destinations'|'experiences'|'page'='page') {
  const name=cleanText(value);
  const agency=cleanText(brand)||'Eden Global Travels';
  const short=agency==='Eden Global Travels'?'Eden':agency;
  const fr=lang==='fr';
  const contexts=kind==='destinations'
    ? (fr ? ['au Burundi',' | Visiter le Burundi',' | Découvrir le Burundi',' | Guide de voyage au Burundi',' | Destination au Burundi']
          : ['in Burundi',' | Visit Burundi',' | Discover Burundi',' | Burundi travel guide',' | Burundi destination'])
    : kind==='experiences'
      ? (fr ? ['au Burundi',' | Excursion au Burundi',' | Sortie au Burundi',' | Voyage au Burundi']
            : ['in Burundi',' | Trip in Burundi',' | Outing in Burundi',' | Travel in Burundi'])
      : (fr ? [' | Voyage au Burundi',' | Burundi',' | Voyages et séjours au Burundi']
            : [' | Travel in Burundi',' | Burundi',' | Trips and travel in Burundi']);

  function candidates(base:string) {
    const result:string[]=[];
    const add=(value:string)=>{ if(!result.includes(value))result.push(value); };
    const branded=(value:string)=>value.toLowerCase().includes(agency.toLowerCase()) ? value : value+' | '+agency;
    add(branded(base));
    for(const context of contexts) {
      if(/burundi/i.test(base) && /burundi/i.test(context))continue;
      add(branded(base+(context.startsWith(' | ')?'':' ')+context));
    }
    for(const context of contexts) {
      if(/burundi/i.test(base) && /burundi/i.test(context))continue;
      add(base+(context.startsWith(' | ')?'':' ')+context+' | '+short);
    }
    add(base+' | '+short);
    add(base);
    const extras=fr
      ? [' | Agence de voyage au Burundi',' | Voyages avec Eden au Burundi',' | Découverte du Burundi',' | Tourisme et voyages au Burundi',' | Guide touristique du Burundi',' | Visites et voyages au Burundi',' | Séjours au Burundi',' | Burundi',' | Voyages',' | Guide de voyage',' | Tourisme au Burundi',' | Voyage et tourisme au Burundi']
      : [' | Travel agency in Burundi',' | Travel with Eden in Burundi',' | Discovering Burundi',' | Tourism and travel in Burundi',' | Tourist guide to Burundi',' | Visits and travel in Burundi',' | Stays in Burundi',' | Burundi',' | Travel',' | Travel guide',' | Tourism in Burundi',' | Travel and tourism in Burundi'];
    for(const extra of extras) {
      if(/burundi/i.test(base) && /burundi/i.test(extra))continue;
      add(base+extra);
      add(base+extra+' | '+short);
    }
    const neutral=fr
      ? [' | Guide et informations pratiques',' | Informations et conseils',' | Guide pratique',' | Photos et informations',' | Informations',' | Conseils de voyage',' | Préparer votre visite',' | Préparer votre voyage',' | Guide',' | Voyage']
      : [' | Guide and practical information',' | Information and advice',' | Practical guide',' | Photos and information',' | Information',' | Travel advice',' | Plan your visit',' | Plan your trip',' | Guide',' | Travel'];
    for(const extra of neutral) {
      add(base+extra);
      add(base+extra+' | '+short);
      add(base+extra+' | '+agency);
    }
    return result;
  }

  const direct=candidates(name).find(titleFits);
  if(direct)return direct;

  const words=name.split(' ');
  if(length(name)>60) {
    for(let i=words.length-1;i>0;i--) {
      const prefix=trimEnd(words.slice(0,i).join(' '));
      if(!prefix || dangling.test(prefix))continue;
      const found=candidates(prefix).find(titleFits);
      if(found)return found;
    }
    return [...name].slice(0,59).join('').trimEnd()+'…';
  }
  // Very short custom names: combine the name with a descriptive phrase.
  const fallback=fr ? name+' | Découvrir le Burundi avec Eden Global Travels' : name+' | Discover Burundi with Eden Global Travels';
  if(titleFits(fallback))return fallback;
  for(const suffix of (fr
    ? [' | Découvrir le Burundi avec notre agence',' | Découvrir le Burundi avec notre équipe',' | Découvrir le Burundi avec Eden',' | Découvrir le Burundi et sa culture',' | Découvrir le Burundi et ses paysages',' | Découvrir le Burundi : nature et culture',' | Découvrir le Burundi : nature, culture et voyages']
    : [' | Discover Burundi with our travel agency',' | Discover Burundi with our travel team',' | Discover Burundi with Eden',' | Discover Burundi and its culture',' | Discover Burundi and its landscapes',' | Discover Burundi: nature and culture',' | Discover Burundi: nature, culture and travel'])) {
    if(titleFits(name+suffix))return name+suffix;
  }
  return name;
}

function closingPhrases(lang:Locale) {
  const fr=lang==='fr';
  const verbs=fr ? ['Préparez','Organisez','Planifiez'] : ['Plan','Organise','Prepare'];
  const objects=fr
    ? ['votre voyage','votre séjour','votre visite','votre escapade','votre prochain voyage','votre prochain séjour','votre prochaine escapade','votre voyage au Burundi','votre séjour au Burundi','votre prochain voyage au Burundi']
    : ['your trip','your stay','your visit','your getaway','your next trip','your next stay','your next getaway','your trip to Burundi','your stay in Burundi','your next trip to Burundi'];
  const endings=fr
    ? [' avec Eden',' avec notre équipe',' avec Eden Global Travels',' avec notre agence',' avec notre agence de voyage',' avec notre équipe à Bujumbura',' avec notre agence à Bujumbura',' avec Eden Global Travels à Bujumbura',' dès aujourd’hui avec Eden',' dès aujourd’hui avec notre équipe']
    : [' with Eden',' with our team',' with Eden Global Travels',' with our agency',' with our travel agency',' with our team in Bujumbura',' with our agency in Bujumbura',' with Eden Global Travels in Bujumbura',' today with Eden',' today with our team'];
  const result:string[]=[];
  for(const ending of endings)for(const object of objects)for(const verb of verbs)result.push(verb+' '+object+ending+'.');
  result.push(...(fr
    ? ['Contactez Eden.','Contactez notre équipe.','Contactez Eden Global Travels.','Écrivez à notre équipe.','Écrivez à notre équipe à Bujumbura.','Demandez conseil à notre équipe.','Demandez conseil à notre équipe à Bujumbura.','Pour toute question, contactez notre équipe.','Pour toute question, contactez Eden Global Travels.','Notre équipe vous accompagne.','Notre équipe à Bujumbura vous accompagne.','Parlons de votre voyage.','Parlons de votre prochain voyage.','Voyagez avec Eden.','Voyagez avec Eden Global Travels.','Découvrez-en plus avec Eden.','Découvrez-en plus avec Eden Global Travels.','Renseignez-vous auprès de notre équipe.','Renseignez-vous auprès d’Eden Global Travels.','Votre agence de voyage à Bujumbura.','Votre agence de voyage au Burundi.','Eden Global Travels, votre agence de voyage à Bujumbura.','Eden Global Travels vous accompagne dans vos voyages.','Du Burundi au reste du monde, voyagez avec Eden.','Du Burundi au reste du monde, voyagez avec Eden Global Travels.']
    : ['Contact Eden.','Contact our team.','Contact Eden Global Travels.','Write to our team.','Write to our team in Bujumbura.','Ask our team for advice.','Ask our team in Bujumbura for advice.','For any questions, contact our team.','For any questions, contact Eden Global Travels.','Our team is here to help.','Our team in Bujumbura is here to help.','Let’s plan your trip.','Let’s plan your next trip.','Travel with Eden.','Travel with Eden Global Travels.','Learn more from Eden.','Learn more from Eden Global Travels.','Ask our team for more information.','Ask Eden Global Travels for more information.','Your travel agency in Bujumbura.','Your travel agency in Burundi.','Eden Global Travels is your travel agency in Bujumbura.','Eden Global Travels supports you on your travels.','From Burundi to the world, travel with Eden.','From Burundi to the world, travel with Eden Global Travels.']));
  return [...new Set(result)];
}
const closings={fr:closingPhrases('fr'),en:closingPhrases('en')};

export function fitDescription(value:string,lang:Locale,extra:string[]=[]) {
  const text=sentence(value);
  if(descriptionFits(text))return text;
  const pool=[...extra.map(sentence).filter(Boolean),...closings[lang]];
  const complete=(base:string,minimum=0) => {
    for(const closing of pool) {
      if(length(closing)<minimum)continue;
      const combined=base ? base+' '+closing : closing;
      if(descriptionFits(combined))return combined;
    }
    return undefined;
  };

  if(length(text)<150) {
    const direct=complete(text,20);
    if(direct)return direct;
    const prefixes=lang==='fr'
      ? ['Eden Global Travels : ','Voyage au Burundi : ','Découvrez le Burundi : ','Eden Global Travels au Burundi : ']
      : ['Eden Global Travels: ','Travel in Burundi: ','Discover Burundi: ','Eden Global Travels in Burundi: '];
    for(const prefix of prefixes) {
      if(!text.toLowerCase().startsWith(prefix.toLowerCase()) && descriptionFits(prefix+text))return prefix+text;
    }
    const short=complete(text);
    if(short)return short;
    const bridges=lang==='fr'
      ? ['Découvrez le Burundi et le monde avec Eden Global Travels.','Notre agence de voyage est basée à Bujumbura, au Burundi.','Eden Global Travels vous accompagne au Burundi et à l’étranger.']
      : ['Discover Burundi and the world with Eden Global Travels.','Our travel agency is based in Bujumbura, Burundi.','Eden Global Travels supports your travels in Burundi and abroad.'];
    for(const bridge of bridges) {
      const combined=text ? text+' '+bridge : bridge;
      if(descriptionFits(combined))return combined;
      if(length(combined)<150) {
        const found=complete(combined,20);
        if(found)return found;
      }
    }
    // Two complementary sentences cover very short or empty descriptions.
    for(const first of closings[lang]) {
      const combined=text ? text+' '+first : first;
      if(length(combined)>=150)continue;
      const found=complete(combined,20);
      if(found)return found;
    }
    return text;
  }

  const sentences=text.match(/[^.!?]+(?:[.!?]+|$)/gu)?.map(s=>s.trim()).filter(Boolean) ?? [];
  let paragraph='';
  for(const part of sentences) {
    const combined=paragraph ? paragraph+' '+part : part;
    if(length(combined)>160)break;
    paragraph=combined;
  }
  if(descriptionFits(paragraph))return paragraph;
  if(length(paragraph)>=70) {
    const found=complete(paragraph,20);
    if(found)return found;
  }

  const words=text.split(' ');
  for(let i=words.length-1;i>0;i--) {
    const prefix=trimEnd(words.slice(0,i).join(' '));
    if(length(prefix)<60)break;
    if(length(prefix)>145 || dangling.test(prefix))continue;
    const found=complete(sentence(prefix),20);
    if(found)return found;
  }
  return [...text].slice(0,159).join('').trimEnd()+'…';
}

export function photoAlt(photo:Photo,lang:Locale,fallback?:string) {
  return cleanText(photo[lang]) || cleanText(fallback) || t(lang,'Voyage au Burundi avec Eden Global Travels','Travel in Burundi with Eden Global Travels');
}

export function seoEntry(data:SeoData,page:Page,slug?:string):Entry|Experience|undefined {
  if(!slug)return undefined;
  return (page==='experiences' ? data.experiences : page==='destinations' ? data.destinations : []).find(item=>item.slug===slug);
}

const pagePhotos:Partial<Record<Page,string>>={
  home:'karera',experiences:'karera',private:'tanganyika',destinations:'gitega',
  packages:'rusizi',services:'kibira',about:'gishora',contact:'gitega',terms:'teza',privacy:'rwihinda'
};

export function seoPhoto(data:SeoData,page:Page,slug?:string):Photo {
  const entry=seoEntry(data,page,slug);
  const choices:Array<Photo|undefined>=[
    ...((entry?.photos) ?? []),
    entry && 'destination' in entry ? data.destinations.find(d=>d.slug===entry.destination)?.photos[0] || burundiPhoto(entry.destination) : undefined,
    entry ? burundiPhoto(entry.slug) : undefined,
    page==='home' ? data.settings.gallery[0] : undefined,
    burundiPhoto(pagePhotos[page] || 'karera')
  ];
  return choices.find((photo):photo is Photo=>Boolean(photo && safeUrl(photo.src)))!;
}

export function seoKey(page:Page,field:'title'|'description'|'image') {
  return 'seo_'+page+'_'+field;
}

export function getSeo(data:SeoData,lang:Locale,page:Page,slug?:string,query:Record<string,string|string[]|undefined>={}) {
  const {settings}=data;
  const entry=seoEntry(data,page,slug);
  const source=slug ? entry?.[lang] : settings[lang];
  const customTitle=cleanText(slug ? source?.seo_title : source?.[seoKey(page,'title')]);
  const customDescription=cleanText(slug ? source?.seo_description : source?.[seoKey(page,'description')]);
  const customImage=safeUrl(cleanText(slug ? source?.seo_image : source?.[seoKey(page,'image')]));
  const brand=cleanText(settings.name)||'Eden Global Travels';
  let [title,description]=pageSeo[lang][page];

  if(brand!=='Eden Global Travels' && !slug) {
    title=fitTitle(title.replace(/\s*\|\s*Eden Global Travels.*$/u,'').replace(/Eden Global Travels/g,brand),lang,brand);
  }

  if(entry) {
    const name=cleanText(entry[lang].title)||entry.slug;
    title=fitTitle(name,lang,brand,page==='destinations'?'destinations':'experiences');
    const intro=cleanText(entry[lang].intro)||name;
    description=fitDescription(intro,lang);
  } else if(page==='private' && query.group==='partner') {
    title=fitTitle(t(lang,'Partenariats touristiques au Burundi','Travel partnerships in Burundi'),lang,brand);
    description=fitDescription(t(lang,
      'Vous êtes une agence, un voyagiste ou une communauté de voyageurs ? Organisez un projet de voyage au Burundi avec Eden Global Travels.',
      'Are you a travel agency, tour operator or travel community? Organise a trip to Burundi in partnership with Eden Global Travels.'),lang);
  } else if(page==='private' && typeof query.package==='string' && packages.some(p=>p.id===query.package)) {
    const tour=packages.find(p=>p.id===query.package)!;
    title=fitTitle(t(lang,'Circuit ','')+tour.name+t(lang,'',' tour'),lang,brand,'experiences');
    description=fitDescription(t(lang,'Demandez un devis pour le circuit ','Request a quote for the ')+tour.name+t(lang,' : ',' tour: ')+tour[lang],lang);
  }

  title=customTitle || title;
  description=customDescription || description;
  const photo=seoPhoto(data,page,slug);
  const image=customImage || photo.src;
  const imageAlt=customImage && customImage!==photo.src ? (entry?.[lang].title || title) : photoAlt(photo,lang,entry?.[lang].title);
  const path=href(lang,page,slug);
  return {title,description,image,imageAlt,path,url:absoluteUrl(path),entry};
}

export function languageAlternates(page:Page,slug?:string) {
  return {fr:absoluteUrl(href('fr',page,slug)),en:absoluteUrl(href('en',page,slug)),'x-default':absoluteUrl(href('fr',page,slug))};
}

const pageLabels:Record<Page,[string,string]>={
  home:['Accueil','Home'],experiences:['Expériences','Experiences'],private:['Voyages privés','Private trips'],
  destinations:['Découvrir le Burundi','Discover Burundi'],about:['À propos','About'],contact:['Contact','Contact'],
  packages:['Circuits pour deux','Tours for two'],services:['Nos services','Our Services'],
  terms:['Conditions de réservation','Booking terms'],privacy:['Confidentialité','Privacy']
};

export function structuredData(data:SeoData,lang:Locale,page:Page,slug?:string,query:Record<string,string|string[]|undefined>={}) {
  const {settings}=data;
  const seo=getSeo(data,lang,page,slug,query);
  const origin=absoluteUrl('/');
  const organizationId=origin+'#organization';
  const websiteId=origin+'#website';
  const social= (Object.keys(socialPlatforms) as (keyof typeof socialPlatforms)[]).flatMap(platform=>{
    if(platform==='whatsapp')return [];
    const url=safeUrl(settings[platform]);
    return url?.startsWith('https://') ? [url] : [];
  });
  const defaultAddress=settings.business==='Rohero I, Avenue du 18 Septembre – Bujumbura';
  const phones=[settings.phone,settings.alternate_phone].filter((p):p is string=>Boolean(p));
  const organization={
    '@type':['TravelAgency','Organization'],
    '@id':organizationId,
    name:settings.name,
    url:origin,
    logo:{'@type':'ImageObject',url:absoluteUrl('/eden-logo.png'),width:2748,height:1625},
    image:absoluteUrl('/destinations/karera.webp'),
    description:cleanText(settings[lang].about)||agencyCopy[lang].about,
    ...(settings.email ? {email:settings.email} : {}),
    ...(settings.phone ? {telephone:settings.phone} : {}),
    ...(phones.length ? {contactPoint:phones.map(telephone=>({'@type':'ContactPoint',telephone,contactType:'customer service',availableLanguage:['fr','en']}))} : {}),
    ...(settings.business ? {address:{'@type':'PostalAddress',streetAddress:settings.business,...(defaultAddress ? {addressLocality:'Bujumbura',addressCountry:'BI'} : {})}} : {}),
    ...(defaultAddress ? {geo:{'@type':'GeoCoordinates',latitude:-3.3873583,longitude:29.3600814},hasMap:'https://maps.app.goo.gl/ywBSf56wWcktF15EA'} : {}),
    availableLanguage:['fr','en'],
    ...(social.length ? {sameAs:social} : {})
  };
  const website={
    '@type':'WebSite','@id':websiteId,url:origin,name:settings.name,inLanguage:['fr','en'],publisher:{'@id':organizationId}
  };
  const pageType=page==='about'?'AboutPage':page==='contact'?'ContactPage':
    !slug && ['destinations','experiences','packages','services'].includes(page)?'CollectionPage':'WebPage';
  const graph:Record<string,unknown>[]=[
    organization,website,
    {'@type':pageType,'@id':seo.url+'#webpage',url:seo.url,name:seo.title,description:seo.description,inLanguage:lang,
      isPartOf:{'@id':websiteId},about:{'@id':organizationId},primaryImageOfPage:{'@type':'ImageObject',url:absoluteUrl(seo.image)}}
  ];

  if(page!=='home') {
    const crumbs=[
      {name:t(lang,...pageLabels.home),url:absoluteUrl(href(lang))},
      {name:t(lang,...pageLabels[page]),url:absoluteUrl(href(lang,page))}
    ];
    if(seo.entry)crumbs.push({name:seo.entry[lang].title || seo.entry.slug,url:seo.url});
    graph.push({'@type':'BreadcrumbList','@id':seo.url+'#breadcrumb',
      itemListElement:crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,name:crumb.name,item:crumb.url}))});
  }

  const list=(items:{name:string;url:string}[])=>({
    '@type':'ItemList',numberOfItems:items.length,
    itemListElement:items.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,url:item.url}))
  });

  if(page==='destinations' && !slug) {
    graph.push(list(data.destinations.map(d=>({name:d[lang].title || d.slug,url:absoluteUrl(href(lang,'destinations',d.slug))}))));
  } else if(page==='experiences' && !slug) {
    graph.push(list(data.experiences.filter(e=>!e.demo).map(e=>({name:e[lang].title || e.slug,url:absoluteUrl(href(lang,'experiences',e.slug))}))));
  } else if(page==='destinations' && seo.entry) {
    const d=seo.entry;
    const images=d.photos.flatMap(p=>safeUrl(p.src) ? [absoluteUrl(p.src)] : []);
    graph.push({'@type':'TouristDestination','@id':seo.url+'#destination',name:d[lang].title,description:d[lang].intro,
      url:seo.url,image:images.length ? images : [absoluteUrl(seo.image)],
      ...(burundiPhoto(d.slug) ? {containedInPlace:{'@type':'Country',name:t(lang,'Burundi','Burundi')}} : {})});
  } else if(page==='experiences' && seo.entry) {
    const e=seo.entry as Experience;
    if(!e.demo) {
      const destination=data.destinations.find(d=>d.slug===e.destination);
      const offers=data.departures.filter(d=>d.experience===e.slug).map(d=>({
        '@type':'Offer',url:seo.url,price:d.price_bif,priceCurrency:'BIF',
        availability:d.closed || d.remaining<=0 ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
        seller:{'@id':organizationId}
      }));
      graph.push({'@type':'TouristTrip','@id':seo.url+'#trip',name:e[lang].title,description:e[lang].intro,url:seo.url,
        image:absoluteUrl(seo.image),provider:{'@id':organizationId},
        ...(destination ? {itinerary:{'@type':'Place',name:destination[lang].title,url:absoluteUrl(href(lang,'destinations',destination.slug))}} : {}),
        ...(offers.length ? {offers} : {})});
    }
  } else if(page==='packages') {
    graph.push(list(packages.map(p=>({name:p.name,url:seo.url+'#'+p.id}))));
    for(const p of packages) {
      graph.push({'@type':'TouristTrip','@id':seo.url+'#'+p.id,name:p.name,description:p[lang],
        image:absoluteUrl('/eden/'+p.id+'.webp'),provider:{'@id':organizationId}});
    }
  } else if(page==='services') {
    graph.push({'@type':'OfferCatalog',name:t(lang,'Services de voyage','Travel services'),
      itemListElement:services.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service',name:s[lang][0],description:s[lang][1],provider:{'@id':organizationId}}}))});
  }
  return {'@context':'https://schema.org','@graph':graph};
}

export function serializeJsonLd(value:unknown) {
  return JSON.stringify(value).replace(/</g,'\\u003c');
}
