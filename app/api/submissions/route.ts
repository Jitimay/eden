import { createHmac, randomUUID } from 'node:crypto';
import { z } from 'zod';
import { database, demoEnabled } from '../../../lib/db';
import { emailReservation, notifyStaff } from '../../../lib/email';

const name = z.string().trim().min(2).max(120);
const contact = z.string().trim().max(200).refine(value => z.email().safeParse(value).success || (/^\+?[\d ()-]+$/.test(value) && value.replace(/\D/g,'').length >= 7 && value.replace(/\D/g,'').length <= 15));
const text = (max:number) => z.string().trim().max(max);
const message = text(3000).min(5);
const schema = z.discriminatedUnion('kind',[
  z.object({kind:z.literal('reservation'),key:z.uuid(),departure:z.uuid(),price:z.number().int().nonnegative(),start:z.iso.datetime({offset:true}),guests:z.coerce.number().int().min(1).max(50),name,contact,locale:z.enum(['fr','en'])}),
  z.object({kind:z.literal('private'),name,contact,dates:text(160).min(2),guests:z.coerce.number().int().min(1).max(1000),interest:text(200).min(2),transport:text(160).min(2),group:z.enum(['family','company','partner','other']),message:text(3000),locale:z.enum(['fr','en'])}),
  z.object({kind:z.literal('contact'),name,contact,message,subject:text(120).optional(),locale:z.enum(['fr','en'])})
]);
export async function POST(request:Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && origin !== new URL(request.url).origin && origin !== process.env.SITE_URL) {
    let sameHost = false;
    try { sameHost = new URL(origin).host === host; } catch { /* Reject invalid origins. */ }
    if (!sameHost) return Response.json({code:'invalid'},{status:403});
  }
  if (Number(request.headers.get('content-length')) > 16000) return Response.json({code:'invalid'},{status:413});
  const body = await request.text();
  if (body.length > 16000) return Response.json({code:'invalid'},{status:413});
  let payload: unknown;
  try { payload = JSON.parse(body); } catch { return Response.json({code:'invalid'},{status:400}); }
  if (z.object({website:z.string().min(1)}).safeParse(payload).success) return Response.json({code:'invalid'},{status:400});
  const parsed = schema.safeParse(payload);
  if (!parsed.success) return Response.json({code:'invalid'},{status:400});
  const db = database();
  if (!db) return Response.json({code:'offline'},{status:503});
  const data = parsed.data;
  const contactKey = data.contact.includes('@') ? data.contact.toLowerCase() : data.contact.replace(/\D/g,'');
  const buckets: [string,number][] = [['contact:'+contactKey,6]];
  const ip = process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for') : null;
  if (ip) buckets.unshift(['ip:'+ip,30]);
  for (const [source,limit] of buckets) {
    const bucket = createHmac('sha256',process.env.SUPABASE_SERVICE_ROLE_KEY!).update(source).digest('hex');
    const {data:allowed,error} = await db.rpc('allow_submission',{p_bucket:bucket,p_limit:limit});
    if (error) return Response.json({code:'offline'},{status:503});
    if (!allowed) return Response.json({code:'limited'},{status:429,headers:{'Retry-After':'600'}});
  }
  if (data.kind === 'reservation') {
    const {data:booking,error} = await db.rpc('request_reservation',{
      p_price:data.price,p_start:data.start,p_key:data.key,p_departure:data.departure,p_guests:data.guests,p_name:data.name,p_contact:data.contact,p_locale:data.locale,p_demo:demoEnabled()
    });
    if (error) {
      const known = ['capacity','unavailable','key_conflict','quote_changed'].includes(error.message);
      return Response.json({code:known ? error.message : 'offline'},{status:known ? 409 : 503});
    }
    if (booking.created) await Promise.all([
      notifyStaff('reservation',booking.id),
      emailReservation(data.contact,data.locale,booking.id,'requested',{
        quoted_start:data.start,total_bif:data.price*data.guests,guests:data.guests
      })
    ]);
    return Response.json({reference:booking.id,status:booking.status});
  }
  const {kind,...details} = data;
  const id = randomUUID();
  const {error} = await db.from('inquiries').insert({id,kind,details});
  if (!error) await notifyStaff(kind,id);
  return error ? Response.json({code:'offline'},{status:503}) : Response.json({saved:true});
}
