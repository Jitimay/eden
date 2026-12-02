import { createServerClient } from '@supabase/ssr';
import { NextResponse,type NextRequest } from 'next/server';

export async function proxy(request:NextRequest) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  let response = NextResponse.next({request});
  if (url && key) {
    const auth = createServerClient(url,key,{cookies:{
      getAll:()=>request.cookies.getAll(),
      setAll:(entries)=>{
        for (const {name,value} of entries) request.cookies.set(name,value);
        response = NextResponse.next({request});
        for (const {name,value,options} of entries) response.cookies.set(name,value,options);
      }
    }});
    await auth.auth.getUser();
  }
  response.headers.set('Cache-Control','private, no-store');
  return response;
}
export const config = {matcher:'/admin/:path*'};
