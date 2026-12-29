import 'server-only';
import { z } from 'zod';
import { demoEnabled } from './db';
import { agencyContacts } from './agency';
import { date, price, t, type Locale } from './content';
import { siteOrigin } from './site-origin';

async function send(to:string, subject:string, text:string, key:string) {
  const {RESEND_API_KEY,RESERVATION_FROM_EMAIL:from} = process.env;
  if (demoEnabled() || !z.email().safeParse(to).success) return;
  if (!RESEND_API_KEY || !from) {
    console.warn('Eden email delivery is not configured');
    return;
  }
  try {
    const response = await fetch('https://api.resend.com/emails',{
      method:'POST',signal:AbortSignal.timeout(4000),
      headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':key},
      body:JSON.stringify({from,to:[to],subject,text})
    });
    if (!response.ok) console.error('Eden email failed',response.status,key);
  } catch { console.error('Eden email delivery failed',key); }
}

export function notifyStaff(kind:'private'|'contact'|'reservation', id:string) {
  const subject = {private:'Nouvelle demande de voyage privé',contact:'Nouveau message',reservation:'Nouvelle demande de réservation'}[kind];
  const section = kind==='reservation' ? 'reservations' : 'inquiries';
  return send(process.env.EDEN_ALERT_EMAIL || agencyContacts.email,subject,
    [subject,siteOrigin()+'/admin#'+section].join('\n\n'),'staff-'+id);
}

type Status = 'requested'|'confirmed'|'declined'|'cancelled';
type Quote = {quoted_start:string|null;total_bif:number|null;guests:number};
export function emailReservation(contact:string, locale:Locale, reference:string, status:Status, quote:Quote, payment?:string) {
  const l = (fr:string,en:string)=>t(locale,fr,en);
  const subject = {
    requested:l('Demande de réservation reçue','Reservation requested'),
    confirmed:l('Réservation confirmée','Reservation confirmed'),
    declined:l('Demande de réservation refusée','Reservation declined'),
    cancelled:l('Réservation annulée','Reservation cancelled')
  }[status];
  const next = status==='requested'
    ? l('Votre place reste à confirmer. Eden vous contactera.','Your spot is pending confirmation. Eden will contact you.')
    : status==='confirmed' ? payment : undefined;
  const body = [subject,l('Référence ','Reference ')+reference,
    quote.quoted_start && date(quote.quoted_start,locale)+' (Bujumbura)',
    l('Voyageurs ','Guests ')+quote.guests,
    quote.total_bif!==null && 'Total '+price(quote.total_bif,locale),
    next,'Eden Global Travels',agencyContacts.email].filter(Boolean).join('\n\n');
  return send(contact,subject,body,status+'-'+reference);
}
