'use client';
import { useRef, useState, type FormEvent } from 'react';
import { date, price, t, type Departure, type Locale } from '../lib/content';
import { useBookingSelection } from './booking-selection';

export function SubmissionForm({lang,kind,departures=[],initialDeparture,interest,subject,initialGuests=1,partner=false}:{lang:Locale;kind:'reservation'|'private'|'contact';departures?:Departure[];initialDeparture?:string;interest?:string;initialGuests?:number;subject?:string;partner?:boolean}) {
  const key = useRef('');
  const fingerprint = useRef('');
  const busy = useRef(false);
  const [state,setState] = useState<{reference?:string;status?:string;saved?:boolean;code?:string}>({});
  const [pending,setPending] = useState(false);
  const l = (fr:string,en:string) => t(lang,fr,en);
  const booking = useBookingSelection();
  const selectedDeparture = booking && departures.some(d=>d.id===booking.selected) ? booking.selected : undefined;
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setState({});
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const payload = {kind,locale:lang,...values};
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
    {kind === 'reservation' && <div className="form-field"><label htmlFor="booking-departure">{l('Départ','Departure')}</label><select id="booking-departure" name="departure" {...(booking ? {value:selectedDeparture ?? initialDeparture ?? departures[0]?.id ?? ''} : {defaultValue:initialDeparture})} onChange={event=>booking?.setSelected(event.target.value)} required>{departures.map(d=><option key={d.id} value={d.id}>{date(d.starts_at,lang)} · {price(d.price_bif,lang)}</option>)}</select></div>}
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
    {state.code && <p role="alert" className="error">{notices[state.code] || notices.offline}</p>}
    <button className="button solid" disabled={pending}>{pending ? l('Envoi…','Sending…') : kind === 'reservation' ? l('Envoyer la demande','Request reservation') : l('Envoyer','Send')}</button>
  </form>;
}
