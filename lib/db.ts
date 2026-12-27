import 'server-only';
import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { defaults, fallbackDestinations, historical, type Departure, type Entry, type Experience, type Settings } from './content';
import { resolveDestinationPhotos } from './destination-photos';

export const demoEnabled = () => process.env.EDEN_DEMO === 'true' && process.env.NODE_ENV !== 'production';

export function database() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}}) : null;
}

export async function authClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const jar = await cookies();
  return createServerClient(url,key,{cookies:{
    getAll: () => jar.getAll(),
    setAll: (entries) => {
      try {
        for (const {name,value,options} of entries) jar.set(name,value,options);
      } catch { /* Read-only Server Component render. */ }
    }
  }});
}

export async function staffDatabase() {
  const auth = await authClient();
  const db = database();
  if (!auth || !db) return null;
  const {data:{user}} = await auth.auth.getUser();
  if (!user) return null;
  const {data,error} = await db.from('staff').select('user_id').eq('user_id',user.id).maybeSingle();
  return data && !error ? db : null;
}

export const catalog = cache(async () => {
  const db = database();
  if (!db) return {settings:defaults,destinations:fallbackDestinations.map(item=>({...item,photos:resolveDestinationPhotos(item.slug,item.photos)})),experiences:[historical],departures:[] as Departure[]};
  let experiences = db.from('experiences').select('*').eq('published',true);
  if (!demoEnabled()) experiences = experiences.eq('demo',false);
  const results = await Promise.all([
    db.from('settings').select('*').eq('id',1).single(),
    db.from('destinations').select('*').eq('published',true).order('slug'),
    experiences.order('slug'),
    db.rpc('upcoming_departures',{include_demo:demoEnabled()})
  ]);
  for (const result of results) {
    if (result.error) throw new Error('Could not load Eden catalog: ' + (result.error.code || result.error.message));
  }
  const [settings,destinations,trips,departures] = results;
  return {settings:settings.data as Settings,destinations:(destinations.data as Entry[]).map(item=>({...item,photos:resolveDestinationPhotos(item.slug,item.photos)})),experiences:trips.data as Experience[],departures:departures.data as Departure[]};
});
