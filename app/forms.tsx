'use client';
import { useBookingSelection } from './booking-selection';
import { useRef, useState, type FormEvent } from 'react';
import { href, date, price, t, type Departure, type Locale } from '../lib/content';

export function SubmissionForm({lang,kind,departures=[],interest,subject,initialGuests=1,partner=false,emailFallback}:{emailFallback?:string;lang:Locale;kind:'reservation'|'private'|'contact';departures?:Departure[];interest?:string;initialGuests?:number;subject?:string;partner?:boolean}) {
  const selection = useBookingSelection();
  const selected = departures.find(d=>d.id===selection?.selected);
  const key = useRef('');
  const fingerprint = useRef('');
  const busy = useRef(false);
  const [state,setState] = useState<{reference?:string;status?:string;saved?:boolean;code?:string}>({});
  const [pending,setPending] = useState(false);
  const l = (fr:string,en:string) => t(lang,fr,en);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    if (emailFallback) {
      const form = new FormData(event.currentTarget);
      const title = String(form.get('subject') || form.get('interest') || l('Demande de renseignements','Travel inquiry'));
      const body = Array.from(form.entries()).filter(([,value])=>value).map(([name,value])=>name+' — '+value).join('\n');
      window.location.href = 'mailto:'+emailFallback+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(body);
      return;
    }
    busy.current = true;
    setPending(true);
    setState({});
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const payload = {kind,locale:lang,...values,price:selected?.price_bif,start:selected?.starts_at};
    const current = JSON.stringify(payload);
    if (kind === 'reservation' && fingerprint.current !== current) {
      key.current = crypto.randomUUID();
      fingerprint.current = current;
    }
    try {
      const response = await fetch('/api/submissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,key:key.current})});
      setState(await response.json());
    } catch { setState({code:'offline'}); }
    finally { busy.current=false; setPending(false); }
  }
  const notices:Record<string,string> = {
    limited:l('Trop de demandes. Réessayez dans dix minutes.','Too many requests. Try again in ten minutes.'),
    quote_changed:l('Le prix ou la date a changé. Actualisez la page avant de réserver.','The price or date has changed. Refresh before booking.'),
    capacity:l('Ce départ ne dispose plus de suffisamment de places.','There are no longer enough spots on this departure.'),
    unavailable:l('Ce départ est fermé.','This departure is closed.'),
    invalid:l('Vérifiez vos informations, notamment votre adresse e-mail ou votre numéro de téléphone.','Check your details, especially your email address or phone number.'),
    key_conflict:l('Modifiez les informations, puis réessayez.','Update your details and try again.'),
    offline:l('Envoi indisponible. Réessayez dans quelques instants.','Submission is unavailable. Try again shortly.')
  };
  if (state.reference || state.saved) {
    const statuses:Record<string,string> = {requested:l('Demande de réservation reçue','Reservation requested'),confirmed:l('Réservation confirmée','Reservation confirmed'),declined:l('Réservation refusée','Reservation declined'),cancelled:l('Réservation annulée','Reservation cancelled')};
    return <div className="notice" role="status"><strong>{state.reference ? statuses[state.status ?? 'requested'] : l('Message reçu','Message received')}</strong>{state.reference && <p>{l('Référence','Reference')} <span className="reference">{state.reference}</span></p>}{state.status === 'requested' && <p>{l('Notre équipe vous contactera après examen de votre demande.','Our team will contact you after reviewing your request.')}</p>}</div>;
  }
  return <form className="form" method="post" onSubmit={submit}>
    {kind === 'reservation' && <div className="form-field"><label htmlFor="booking-departure">{l('Départ','Departure')}</label><select id="booking-departure" name="departure" value={selected?.id ?? ''} onChange={event=>selection?.setSelected(event.target.value)} required>
      <option disabled value="">{l('Choisissez un départ','Choose a departure')}</option>{departures.map(d=><option key={d.id} value={d.id}>{date(d.starts_at,lang)} · {price(d.price_bif,lang)}</option>)}</select></div>}
    <input name="website" hidden tabIndex={-1} autoComplete="off" aria-hidden="true"/>
    {kind === 'private' && <>
      <label>{l('Type de groupe','Group type')}<select name="group" defaultValue={partner ? 'partner' : 'family'}><option value="family">{l('Famille','Family')}</option><option value="company">{l('Entreprise','Company')}</option><option value="partner">{l('Partenaire de voyage','Travel partner')}</option><option value="other">{l('Autre groupe','Other group')}</option></select></label>
      <label>{l('Dates souhaitées','Preferred dates')}<input name="dates" required maxLength={160}/></label>
      <label>{l('Expérience souhaitée','Experience of interest')}<input name="interest" defaultValue={interest} required maxLength={200}/></label>
      <label>{l('Besoins de transport','Transport needs')}<input name="transport" required maxLength={160}/></label>
    </>}
    {kind !== 'contact' && <label>{l('Nombre de personnes','Number of guests')}<input type="number" min="1" max={kind === 'private' ? 1000 : 50} defaultValue={initialGuests} name="guests" required/></label>}
    <label>{l('Nom complet','Full name')}<input name="name" autoComplete="name" required minLength={2} maxLength={120}/></label>
    <label>{l('E-mail ou téléphone','Email or phone')}<input name="contact" required maxLength={200}/></label>
    {kind === 'contact' && subject && <label>{l('Service souhaité','Service of interest')}<input name="subject" maxLength={120} defaultValue={subject}/></label>}
    {kind !== 'reservation' && <label>{kind === 'contact' ? l('Message','Message') : l('Informations complémentaires (facultatif)','Additional details (optional)')}<textarea name="message" rows={4} maxLength={3000} minLength={kind === 'contact' ? 5 : undefined} required={kind === 'contact'}/></label>}
    {emailFallback && <p>{l('Votre messagerie ouvrira un brouillon. Envoyez-le à ','Your email app will open a draft. Send it to ')}<a href={'mailto:'+emailFallback}>{emailFallback}</a>.</p>}
    <a href={href(lang,'privacy')}>{l('Confidentialité','Privacy')}</a>
    {state.code && <p role="alert" className="error">{notices[state.code] || notices.offline}</p>}
    <button className="button solid" disabled={pending || (kind==='reservation' && !selected)}>{emailFallback ? l('Préparer un e-mail','Prepare email') : pending ? l('Envoi…','Sending…') : kind === 'reservation' ? l('Envoyer la demande','Request reservation') : l('Envoyer','Send')}</button>
  </form>;
}
