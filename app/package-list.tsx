import Image from 'next/image';
import Link from 'next/link';
import { href, t, type Locale } from '../lib/content';
import { packages } from '../lib/packages';

export function PackageList({lang,featured=false}:{lang:Locale;featured?:boolean}) {
  const l = (fr:string,en:string)=>t(lang,fr,en);
  const Heading = featured ? 'h2' : 'h1';
  const TourHeading = featured ? 'h3' : 'h2';
  const quote = l('Demander un devis','Request a quote');
  return <section className="section">
    <p className="eyebrow">{l('Burundi · 2 jours, 1 nuit','Burundi · 2 days, 1 night')}</p>
    <Heading>{l('Circuits pour deux','Tours for two')}</Heading>
    <p>{l('Tarifs indicatifs pour deux personnes. Eden confirme le prix et les disponibilités selon vos dates.','Prices are estimates for two guests. Eden confirms the price and availability for your dates.')}</p>
    <div className="eden-packages">
      {(featured ? packages.slice(0,3) : packages).map((item,index)=>{
        const message=l('Bonjour Eden, je souhaite un devis pour deux personnes pour le circuit ','Hello Eden, please send me a quote for two guests for ')+item.name+'.';
        const context = <span className="sr-only"> — {item.name}</span>;
        return <article key={item.id} id={item.id} aria-labelledby={item.id+'-title'}>
          <div className="tour-heading">
            <div className="tour-art">
              <Image src={'/eden/'+item.id+'.webp'} width={1200} height={1698}
                sizes="(max-width:650px) 36vw, 150px" alt={l('Affiche du circuit ','Tour poster for ')+item.name+l(' au Burundi avec Eden Global Travels',' in Burundi with Eden Global Travels')}
                loading={!featured && index===0 ? 'eager' : 'lazy'} fetchPriority={!featured && index===0 ? 'high' : undefined}/>
              {/* All eight originals have the same printed button. Keep it out of the UI. */}
              <span aria-hidden="true">EDEN</span>
            </div>
            <div>
              <TourHeading id={item.id+'-title'}>{item.name}</TourHeading>
              <p className="tour-price"><strong>{l(item.price+' $','$'+item.price)}</strong> {l('pour deux','for two')}</p>
              <span>{l('2 jours, 1 nuit','2 days, 1 night')}</span>
            </div>
          </div>
          <p>{item[lang]}</p>
          <details>
            <summary>{l('Ce qui est inclus','What’s included')}{context}</summary>
            <p>{l('Transferts aller-retour, hébergement, photos et assistance.','Pickup and drop-off, accommodation, photos and assistance.')} {item.id!=='buyogoma' && l('Déjeuner inclus.','Lunch included.')}</p>
          </details>
          <div className="actions">
            <Link className="button solid" href={href(lang,'private')+'?package='+item.id}>{quote}{context}</Link>
            <a className="text-link" href={'https://wa.me/25766930808?text='+encodeURIComponent(message)}>WhatsApp{context} <span aria-hidden="true">↗</span></a>
          </div>
        </article>;
      })}
    </div>
    {featured && <div className="actions"><Link className="button quiet" href={href(lang,'packages')}>{l('Voir les 8 circuits','Explore all 8 tours')} →</Link></div>}
  </section>;
}
