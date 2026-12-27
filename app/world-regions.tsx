import Image from 'next/image';
import Link from 'next/link';
import { href, t, type Locale } from '../lib/content';

export const regions = [
  {id:'africa',name:{fr:'Afrique',en:'Africa'},description:{fr:'Des savanes d’Afrique de l’Est aux côtes de l’océan Indien.',en:'From East African savannas to the shores of the Indian Ocean.'}},
  {id:'asia',name:{fr:'Asie',en:'Asia'},description:{fr:'Temples, marchés et paysages tropicaux.',en:'Temples, street markets, and tropical landscapes.'}},
  {id:'europe',name:{fr:'Europe',en:'Europe'},description:{fr:'Capitales historiques, musées et escapades à la campagne.',en:'Historic capitals, museums, and countryside escapes.'}},
  {id:'north-america',name:{fr:'Amérique du Nord',en:'North America'},description:{fr:'Grandes villes, parcs nationaux et routes panoramiques.',en:'Big cities, national parks, and scenic road trips.'}},
  {id:'south-america',name:{fr:'Amérique du Sud',en:'South America'},description:{fr:'Des sommets des Andes aux villes animées du littoral.',en:'From Andean peaks to lively coastal cities.'}},
  {id:'oceania',name:{fr:'Océanie',en:'Oceania'},description:{fr:'Villes portuaires, côtes sauvages et îles du Pacifique.',en:'Harbor cities, wild coastlines, and Pacific islands.'}}
];

export function WorldRegions({lang}:{lang:Locale}) {
  return <section className="section regions-section" id="world-regions" aria-labelledby="world-regions-title">
    <div className="destination-heading">
      <h2 id="world-regions-title">{t(lang,'Explorer par région','Explore by region')}</h2>
      <Link className="text-link" href={href(lang,'private')}>{t(lang,'Planifier un voyage','Plan a trip')} ↗</Link>
    </div>
    <p className="lead">{t(lang,'Du Burundi au reste du monde, choisissez une région et parlez-nous de votre projet de voyage.','From Burundi to the rest of the world, choose a region and tell us what kind of trip you have in mind.')}</p>
    <ul className="regions-grid">
      {regions.map(region=><li key={region.id}>
        <Link className="region-card" href={href(lang,'private')+'?region='+region.id}>
          <div className="region-image"><Image src={'/regions/'+region.id+'.webp'} alt={t(lang,'Illustration de voyage : ','Travel illustration: ')+region.name[lang]+' — '+region.description[lang]} loading="lazy" fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 390px"/></div>
          <div className="region-copy">
            <h3>{region.name[lang]}</h3>
            <p>{region.description[lang]}</p>
            <span className="region-arrow" aria-hidden="true">↗</span>
          </div>
        </Link>
      </li>)}
    </ul>
    <p className="region-credit">{t(lang,'Photos d’illustration','Illustrative photos')}</p>
  </section>;
}
