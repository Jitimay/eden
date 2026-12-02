import 'server-only';
import { z } from 'zod';
import { database, demoEnabled } from './db';
import { t,type Locale } from './content';

export async function emailReservation(contact:string, locale:Locale, reference:string, status:'requested'|'confirmed') {
  const {RESEND_API_KEY,RESERVATION_FROM_EMAIL} = process.env;
  if (!RESEND_API_KEY || !RESERVATION_FROM_EMAIL || demoEnabled() || !z.email().safeParse(contact).success) return;
  try {
    const db = database();
    const {data} = await db!.from('settings').select('name,fr,en').eq('id',1).single();
    const subject = status === 'confirmed' ? t(locale,'Réservation confirmée','Reservation confirmed') : t(locale,'Demande de réservation reçue','Reservation requested');
    const payment = status === 'confirmed' ? data?.[locale]?.payment : undefined;
    const next = status === 'requested' ? t(locale,"L’équipe vous contactera après examen de votre demande.","Our team will contact you after reviewing your request.") : payment;
    const response = await fetch('https://api.resend.com/emails',{
      method:'POST',signal:AbortSignal.timeout(4000),
      headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':status+'-'+reference},
      body:JSON.stringify({from:RESERVATION_FROM_EMAIL,to:[contact],subject,text:[subject, t(locale,'Référence ','Reference ')+reference,next,data?.name].filter(Boolean).join('\n\n')})
    });
    if (!response.ok) console.error('Reservation email failed',response.status);
  } catch { console.error('Reservation email delivery failed'); }
}
