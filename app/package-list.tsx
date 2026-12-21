import Image from 'next/image';
import Link from 'next/link';
import { href, t, type Locale } from '../lib/content';
import { packages } from '../lib/packages';

export function PackageList({lang,featured=false}:{lang:Locale;featured?:boolean}) {
  const l = (fr:string,en:string)=>t(lang,fr,en);
  const Heading = featured ? 'h2' : 'h1';
  return <section className="section">
    <p className="eyebrow">{l('Burundi · 2 jours, 1 nuit','Burundi · 2 days, 1 night')}</p>
    <Heading>{l('Circuits pour deux','Tours for two')}</Heading>
    <p>{l('Tarifs indicatifs des brochures pour deux personnes. Eden confirme le prix et les disponibilités sur demande.','Brochure prices are estimates for two guests. Ask Eden to confirm the current price and availability.')}</p>
    <div className="eden-packages">
      {(featured ? packages.slice(0,3) : packages).map(item=>{
        const src='/eden/'+item.id+'.webp';
        const message=l('Bonjour Eden, je souhaite un devis pour ','Hello Eden, please send me a quote for ')+item.name+'.';
        return <article key={item.id} id={item.id}>
          <a href={src} target="_blank" rel="noopener"><Image src={src} width={1200} height={1698} sizes="(max-width:650px) 92vw, 400px" alt={item.name+l(' — agrandir la brochure en anglais',' — enlarge brochure')}/></a>
          <h3>{item.name}</h3>
          <strong>{l(item.price+' $ pour deux','$'+item.price+' for two')}</strong>
          <p>{item[lang]}</p>
          <details><summary>{l('Prestations et brochure','Inclusions and brochure')}</summary>
            <p>{l('Transferts aller-retour, hébergement, photos et assistance.','Pickup and drop-off, accommodation, photos and assistance.')} {item.id!=='buyogoma' && l('Déjeuner inclus.','Lunch included.')}</p>
            <a className="text-link" href={src} download>{l('Télécharger la brochure (anglais)','Download brochure')}</a>
          </details>
          <div className="actions">
            <Link className="button solid" href={href(lang,'private')+'?package='+item.id}>{l('Demander un devis','Request a quote')}</Link>
            <a className="text-link" href={'https://wa.me/25766930808?text='+encodeURIComponent(message)}>WhatsApp ↗</a>
          </div>
        </article>;
      })}
    </div>
    {featured && <div className="actions"><Link className="button quiet" href={href(lang,'packages')}>{l('Voir les 8 circuits','Explore all 8 tours')} →</Link></div>}
  </section>;
}
