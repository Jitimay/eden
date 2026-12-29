import { agencyCopy, socialPlatforms } from '../../lib/agency';
import type { Metadata } from 'next';
import Link from 'next/link';
import { staffDatabase } from '../../lib/db';
import { resolveDestinationPhotos } from '../../lib/destination-photos';
import { date, price, locales, type Entry, type Experience, type Settings } from '../../lib/content';
import { localizedFields, seoFields, type ContentTable } from '../../lib/admin-fields';
import { pageSeo } from '../../lib/seo';
import type { Page } from '../../lib/content';
import { changeReservation, saveContent, saveDeparture, signIn, signOut } from './actions';

import { PhotoFields } from './photos';

export const dynamic = 'force-dynamic';
export const metadata:Metadata = {title:'Staff | Eden Global Travels',robots:{index:false,follow:false}};
const messages:Record<string,string> = {
  configuration:'Supabase is not configured.',login:'Check your email and password.',denied:'This account has no staff access.',
  saved:'Saved.',invalid:'Check the required fields, dates, and photo entries.',save_failed:'The change could not be saved.',
  duplicate:'That slug or departure already exists.',capacity:'There are not enough seats for this change.',
  unavailable:'Departure closed, unpublished or expired. Review availability.',
  quote_changed:'The original quote is missing or has changed. Ask the guest to request the current offer again.',
  transition:'This reservation has already changed. Review its current status.'
};

function ContentForm({table,entry,settings,destinations=[]}:{table:ContentTable;entry?:Entry|Experience;settings?:Settings;destinations?:Entry[]}) {
  const current = entry || settings;
  return <form className="form admin-form" action={saveContent.bind(null,table,entry?.slug ?? (settings ? '1' : null))}>
    {table==='settings' && settings ? <>
      <label>Agency name<input name="name" required defaultValue={settings.name}/></label>
      {(['email','phone','alternate_phone','business'] as const).map(key=><label key={key}>{key==='alternate_phone'?'Alternate phone':key}<input name={key} defaultValue={settings[key] ?? ''}/></label>)}
      {(Object.keys(socialPlatforms) as (keyof typeof socialPlatforms)[]).map(platform=><label key={platform}>
        {socialPlatforms[platform]} URL<input name={platform} type="url" defaultValue={settings[platform] ?? ''}/>
      </label>)}
    </> : <>
      {!entry && <label>URL slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*"/></label>}
      <label className="check"><input type="checkbox" name="published" defaultChecked={entry?.published}/> Published</label>
      {table==='experiences' && <>
        <label>Type (slug)<input name="category" required pattern="[a-z0-9]+(-[a-z0-9]+)*" defaultValue={entry && 'category' in entry ? entry.category : 'nature'}/></label>
        <label>Destination<select name="destination" defaultValue={entry && 'destination' in entry ? entry.destination ?? '' : ''}><option value="">No destination</option>{destinations.map(d=><option value={d.slug} key={d.slug}>{d.en.title}</option>)}</select></label>
      </>}
    </>}
    <div className="admin-grid">{locales.map(lang=><fieldset key={lang}><legend>{lang==='fr'?'French':'English'}</legend>
      {Object.entries(localizedFields[table]).map(([key,name])=><label key={key}>{name}
        <textarea name={lang+'_'+key} rows={key==='intro' || key==='itinerary' || key==='terms' || key==='privacy' ? 4 : 2} defaultValue={current?.[lang][key] ?? (table==='settings' ? (agencyCopy[lang] as Record<string,string>)[key] : undefined) ?? ''} required={key==='title' || key==='intro'} maxLength={20000}/>
      </label>)}
      <details className="admin-seo">
        <summary>SEO and social sharing</summary>
        <p>Leave a field empty to use automatically generated metadata. Recommended: 50–60 characters for titles and 150–160 for descriptions.</p>
        {seoFields(table).map(group=>{
          const defaults=table==='settings' ? pageSeo[lang][group.page as Page] : undefined;
          const fields=<>
            <label>SEO title<input name={lang+'_'+group.title} defaultValue={current?.[lang][group.title] ?? ''} placeholder={defaults?.[0] ?? current?.[lang].title ?? ''} maxLength={1000}/></label>
            <label>SEO description<textarea name={lang+'_'+group.description} rows={3} defaultValue={current?.[lang][group.description] ?? ''} placeholder={defaults?.[1] ?? current?.[lang].intro ?? ''} maxLength={1000}/></label>
            <label>Social sharing image URL<input name={lang+'_'+group.image} defaultValue={current?.[lang][group.image] ?? ''} placeholder="https://… or /destinations/…" maxLength={2048}/></label>
          </>;
          return table==='settings'
            ? <details key={group.page}><summary>{group.name}</summary>{fields}</details>
            : <div key={group.page}>{fields}</div>;
        })}
      </details>
    </fieldset>)}</div>
    <PhotoFields name={table==='settings'?'gallery':'photos'} initial={settings?.gallery ?? entry?.photos ?? []} label={table==='settings'?'Past outing gallery':'Photos'}/>
    <button className="button solid">Save</button>
  </form>;
}

type AdminDeparture = {id:string;experience:string;starts_at:string;price_bif:number;capacity:number;published:boolean;closed:boolean};
function DepartureForm({entry,experiences}:{entry?:AdminDeparture;experiences:Experience[]}) {
  const local = entry ? new Date(new Date(entry.starts_at).getTime()+7200000).toISOString().slice(0,16) : undefined;
  return <form className="form admin-form" action={saveDeparture.bind(null,entry?.id ?? null)}>
    <label>Experience<select name="experience" defaultValue={entry?.experience} required>{experiences.map(e=><option value={e.slug} key={e.slug}>{e.en.title}</option>)}</select></label>
    <label>Departure date and time (Burundi)<input name="starts_at" type="datetime-local" required defaultValue={local}/></label>
    <label>Price (BIF)<input name="price_bif" type="number" min="0" required defaultValue={entry?.price_bif}/></label>
    <label>Capacity<input name="capacity" type="number" min="1" max="10000" required defaultValue={entry?.capacity}/></label>
    <label className="check"><input name="published" type="checkbox" defaultChecked={entry?.published}/> Published</label>
    <label className="check"><input name="closed" type="checkbox" defaultChecked={entry?.closed}/> Booking closed</label>
    <button className="button solid" disabled={!experiences.length}>Save departure</button>
  </form>;
}

type Booking = {quoted_start:string|null;total_bif:number|null;unit_price_bif:number|null;id:string;departure:string;guests:number;name:string;contact:string;locale:string;status:string;created_at:string};
type Inquiry = {id:string;kind:string;details:Record<string,string|number>;created_at:string};
export default async function Admin({searchParams}:{searchParams:Promise<{notice?:string}>}) {
  const {notice} = await searchParams;
  const db = await staffDatabase();
  const feedback=notice && messages[notice] && <p className="notice" role={notice==='saved'?'status':'alert'}>{messages[notice]}</p>;
  if (!db) return <main className="section readable"><Link href="/fr">← Eden Travel</Link><h1>Staff sign-in</h1>{feedback}
    <form className="form" action={signIn}><label>Email<input name="email" type="email" autoComplete="username" required/></label><label>Password<input name="password" type="password" autoComplete="current-password" required/></label><button className="button solid">Sign in</button></form></main>;
  const [config,dest,exp,trips,res,inq] = await Promise.all([
    db.from('settings').select('*').eq('id',1).single(),db.from('destinations').select('*').order('slug'),db.from('experiences').select('*').order('slug'),
    db.from('departures').select('*').order('starts_at',{ascending:false}),db.from('reservations').select('*').order('created_at',{ascending:false}),db.from('inquiries').select('*').order('created_at',{ascending:false})
  ]);
  if ([config,dest,exp,trips,res,inq].some(result=>result.error)) throw new Error('Could not load the staff dashboard');
  const settings = config.data as Settings;
  const destinations = (dest.data as Entry[]).map(item=>({...item,photos:resolveDestinationPhotos(item.slug,item.photos)})), experiences = exp.data as Experience[], departures = trips.data as AdminDeparture[];
  const reservations = res.data as Booking[], inquiries = inq.data as Inquiry[];
  const missing = locales.flatMap(lang=>(['terms','privacy'] as const).filter(key=>!settings[lang][key]?.trim()).map(key=>localizedFields.settings[key]+' ('+lang.toUpperCase()+')'));
  return <main className="section admin">
    <div className="admin-heading"><Link href="/fr">← Public site</Link><form action={signOut}><button className="button quiet">Sign out</button></form></div>
    <h1>Staff dashboard</h1>{feedback}
    {missing.length>0 && <p className="notice"><strong>Policies awaiting approved copy</strong><br/>{missing.join(' · ')}</p>}
    <nav className="filters" aria-label="Dashboard sections">{['Reservations','Inquiries','Departures','Experiences','Destinations','Settings'].map(item=><a href={'#'+item.toLowerCase()} key={item}>{item}</a>)}</nav>
    <section className="detail" id="reservations"><h2>Reservations</h2>
      {!reservations.length && <p>No reservations yet.</p>}
      {reservations.map(booking=>{
        const departure = departures.find(d=>d.id===booking.departure);
        const trip = experiences.find(e=>e.slug===departure?.experience);
        return <article className="admin-row" key={booking.id}><h3>{booking.name} · {booking.status}</h3>
          <p>{trip?.en.title} {departure && date(departure.starts_at,'en')} · {booking.guests} guest(s) · {booking.contact} · {booking.locale.toUpperCase()}</p><p className="reference">{booking.id}</p>
          {booking.quoted_start && booking.total_bif!==null && booking.unit_price_bif!==null
            ? <p>Original offer · {date(booking.quoted_start,'en')} · {price(booking.unit_price_bif,'en')} per guest · {price(booking.total_bif,'en')} total</p>
            : <p>Original offer unavailable</p>}
          {booking.status==='confirmed'  && settings[booking.locale==='fr'?'fr':'en'].payment && <p className="multiline">{settings[booking.locale==='fr'?'fr':'en'].payment}</p>}
          {['requested','confirmed'].includes(booking.status) && <form className="actions" action={changeReservation.bind(null,booking.id)}>
            {booking.status==='requested' && <><button className="button solid" name="status" value="confirmed">Confirm</button><button className="button quiet" name="status" value="declined">Decline</button></>}
            <button className="button quiet" name="status" value="cancelled">Cancel</button>
          </form>}
        </article>;
      })}
    </section>
    <section className="detail" id="inquiries"><h2>Inquiries and contact messages</h2>
      {!inquiries.length && <p>No messages yet.</p>}
      {inquiries.map(item=><article className="admin-row" key={item.id}><h3>{item.kind==='private'?'Private trip':'Contact'} · {date(item.created_at,'en')}</h3><dl>{Object.entries(item.details).map(([key,value])=>value!=='' && <div key={key}><dt>{key}</dt><dd className="multiline">{value}</dd></div>)}</dl></article>)}
    </section>
    <section className="detail" id="departures"><h2>Departures</h2><details><summary>Add departure</summary><DepartureForm experiences={experiences}/></details>
      {departures.map(d=><details key={d.id}><summary>{experiences.find(e=>e.slug===d.experience)?.en.title} · {date(d.starts_at,'en')}</summary><DepartureForm entry={d} experiences={experiences}/></details>)}</section>
    <section className="detail" id="experiences"><h2>Experiences</h2><details><summary>Add experience</summary><ContentForm table="experiences" destinations={destinations}/></details>
      {experiences.map(e=><details key={e.slug}><summary>{e.en.title} {e.demo?'(demo)':e.published?'':'(draft)'}</summary><ContentForm table="experiences" entry={e} destinations={destinations}/></details>)}</section>
    <section className="detail" id="destinations"><h2>Destinations</h2><details><summary>Add destination</summary><ContentForm table="destinations"/></details>
      {destinations.map(d=><details key={d.slug}><summary>{d.en.title} {d.published?'':'(draft)'}</summary><ContentForm table="destinations" entry={d}/></details>)}</section>
    <section className="detail" id="settings"><h2>Site settings and policies</h2><details><summary>Edit settings</summary><ContentForm table="settings" settings={settings}/></details></section>
  </main>;
}
