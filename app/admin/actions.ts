'use server';
import { socialPlatforms } from '../../lib/agency';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { authClient, staffDatabase } from '../../lib/db';
import { safeUrl, locales } from '../../lib/content';
import { emailReservation } from '../../lib/email';
import { localizedFields, seoFields, type ContentTable } from '../../lib/admin-fields';

const field = (form:FormData,key:string) => String(form.get(key) ?? '').trim();
const id = z.uuid();
const slug = z.string().max(100).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const integer = (min:number,max:number) => z.coerce.number().int().min(min).max(max);
const photo = z.object({src:z.string().max(2048).refine(value=>Boolean(safeUrl(value))),fr:z.string().trim().min(1).max(240),en:z.string().trim().min(1).max(240),demo:z.boolean().optional()});
const photos = z.array(photo).max(30);
function photoList(raw:string) { return photos.parse(JSON.parse(raw || '[]')); }
function done(result:string):never {
  redirect('/admin?notice='+encodeURIComponent(result));
}
async function requireStaff() {
  const db = await staffDatabase();
  if (!db) redirect('/admin');
  return db;
}
function saved() {
  revalidatePath('/', 'layout');
  done('saved');
}

export async function signIn(form:FormData) {
  const auth = await authClient();
  if (!auth) done('configuration');
  const parsed = z.object({email:z.email(),password:z.string().min(1).max(500)}).safeParse({email:field(form,'email'),password:form.get('password')});
  if (!parsed.success) done('login');
  const {error} = await auth.auth.signInWithPassword(parsed.data);
  if (error) done('login');
  if (!await staffDatabase()) {
    await auth.auth.signOut();
    done('denied');
  }
  redirect('/admin');
}
export async function signOut() {
  const auth = await authClient();
  await auth?.auth.signOut();
  redirect('/admin');
}

export async function saveContent(table:ContentTable, existing:string|null, form:FormData) {
  const db = await requireStaff();
  if (!(table in localizedFields)) done('invalid');
  const groups = seoFields(table);
  const seoKeys = groups.flatMap(group=>[group.title,group.description,group.image]);
  const imageKeys = new Set(groups.map(group=>group.image));
  let previous:Partial<Record<'fr'|'en',Record<string,string>>> = {};
  if (existing && locales.some(lang=>seoKeys.some(key=>!form.has(lang+'_'+key)))) {
    const {data,error} = await db.from(table).select('fr,en').eq(table==='settings'?'id':'slug',existing).maybeSingle();
    if (error) done('save_failed');
    previous = data ?? {};
  }
  let values;
  try {
    const copy = Object.fromEntries(locales.map(lang=>{
      const content:Record<string,string> = Object.fromEntries(Object.keys(localizedFields[table]).map(key=>{
        const value = z.string().max(20000).parse(field(form,lang+'_'+key));
        if ((key==='title' || key==='intro') && !value) throw new Error('missing translation');
        if (key==='map' && value && !safeUrl(value)) throw new Error('map URL');
        return [key,value];
      }));
      for (const key of seoKeys) {
        const name = lang+'_'+key;
        const value = form.has(name) ? z.string().max(imageKeys.has(key)?2048:1000).parse(field(form,name)) : previous[lang]?.[key];
        if (imageKeys.has(key) && value && !safeUrl(value)) throw new Error('SEO image URL');
        if (value) content[key] = value;
      }
      return [lang,content];
    }));
    if (table === 'settings') {
      const email = field(form,'email');
      const phone = field(form,'phone');
      const alternatePhone = field(form,'alternate_phone');
      const socialLinks = Object.fromEntries(Object.keys(socialPlatforms).map(platform=>{
        const url = field(form,platform);
        if (url && new URL(url).protocol!=='https:') throw new Error('https URL');
        return [platform,url || null];
      }));
      if (email) z.email().parse(email);
      for (const number of [phone,alternatePhone]) if (number) z.string().regex(/^\+?[\d ()-]{7,25}$/).parse(number);
      values = {id:1,name:z.string().min(1).max(150).parse(field(form,'name')),email:email||null,phone:phone||null,alternate_phone:alternatePhone||null,...socialLinks,business:z.string().max(3000).parse(field(form,'business')),gallery:photoList(field(form,'gallery')),...copy};
    } else {
      const destination = field(form,'destination');
      values = {slug:slug.parse(existing ?? field(form,'slug')),published:form.has('published'),photos:photoList(field(form,'photos')),...copy,
        ...(table==='experiences' ? {category:slug.parse(field(form,'category')),destination:destination ? slug.parse(destination) : null,...(existing ? {} : {demo:false})} : {})};
    }
  } catch { done('invalid'); }
  const result = existing ? await db.from(table).update(values).eq(table==='settings'?'id':'slug',existing).select().single() : await db.from(table).insert(values);
  if (result.error) done(result.error.code==='23505'?'duplicate':'save_failed');
  saved();
}

export async function saveDeparture(existing:string|null, form:FormData) {
  const db = await requireStaff();
  let values;
  try {
    if (existing) id.parse(existing);
    const localTime = z.string().regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/).parse(field(form,'starts_at'));
    values = {experience:slug.parse(field(form,'experience')),starts_at:new Date(localTime+':00+02:00').toISOString(),
      price_bif:integer(0,2147483647).parse(field(form,'price_bif')),capacity:integer(1,10000).parse(field(form,'capacity')),published:form.has('published'),closed:form.has('closed')};
  } catch { done('invalid'); }
  const result = existing ? await db.from('departures').update(values).eq('id',existing).select().single() : await db.from('departures').insert(values);
  if (result.error) done(result.error.message==='capacity'?'capacity':result.error.code==='23505'?'duplicate':'save_failed');
  saved();
}

export async function changeReservation(booking:string, form:FormData) {
  const db = await requireStaff();
  const next = z.enum(['confirmed','declined','cancelled']).safeParse(field(form,'status'));
  if (!next.success || !id.safeParse(booking).success) done('invalid');
  const {data,error} = await db.rpc('change_reservation',{p_id:booking,p_status:next.data});
  if (error && ['unavailable','quote_changed'].includes(error.message)) done(error.message);
  if (error) done(error.message==='capacity'?'capacity':error.message==='invalid_transition'?'transition':'save_failed');
  if (data.changed) {
    const settings = data.status==='confirmed' ? await db.from('settings').select('fr,en').eq('id',1).single() : null;
    await emailReservation(data.contact,data.locale,data.id,next.data,data,settings?.data?.[data.locale==='fr'?'fr':'en']?.payment);
  }
  saved();
}
