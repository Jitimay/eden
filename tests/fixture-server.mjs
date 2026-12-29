import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';

export const staffId = '55000000-0000-4000-8000-000000000001';
export const staffEmail = 'staff@example.invalid';
export const staffPassword = 'local-fixture-only';
const user = {id:staffId,email:staffEmail,aud:'authenticated',role:'authenticated',app_metadata:{provider:'email'},user_metadata:{},created_at:'2026-01-01T00:00:00Z'};
const accessToken = ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',Buffer.from(JSON.stringify({sub:staffId,role:'authenticated',exp:Math.floor(Date.now()/1000)+3600})).toString('base64url'),'fixture'].join('.');
const tables = new Set(['settings','experiences','destinations','departures','reservations','inquiries','staff']);
const identifier = field => {
  if (!/^[a-z_]+$/.test(field)) throw new Error('Invalid fixture identifier');
  return '"' + field + '"';
};
const rpc = {
  allow_submission:['p_bucket','p_limit'],
  upcoming_departures:['include_demo'],
  request_reservation:['p_key','p_departure','p_guests','p_name','p_contact','p_locale','p_demo','p_price','p_start'],
  change_reservation:['p_id','p_status']
};

export async function fixtureDatabase() {
  const db = new PGlite();
  await db.exec('create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key);');
  const migrations = new URL('../supabase/migrations/',import.meta.url);
  for (const file of (await readdir(migrations)).filter(name=>name.endsWith('.sql')).sort()) {
    await db.exec(await readFile(new URL(file,migrations),'utf8'));
  }
  await db.exec(await readFile(new URL('../supabase/seed.sql',import.meta.url),'utf8'));
  await db.query('insert into auth.users values($1)',[staffId]);
  await db.query('insert into staff values($1)',[staffId]);
  return db;
}

export async function fixtureServer(db) {
  const server = createServer(async (req,res)=>{
    const url = new URL(req.url,'http://localhost');
    const send = (status,value) => {
      res.writeHead(status,{'Content-Type':'application/json'});
      res.end(JSON.stringify(value));
    };
    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {};
      if (url.pathname==='/auth/v1/token') {
        return body.email===staffEmail && body.password===staffPassword
          ? send(200,{user,access_token:accessToken,token_type:'bearer',expires_in:3600,refresh_token:'fixture-refresh'})
          : send(400,{message:'Invalid credentials'});
      }
      if (url.pathname==='/auth/v1/user') return req.headers.authorization==='Bearer '+accessToken ? send(200,user) : send(401,{message:'Unauthorized'});
      if (url.pathname==='/auth/v1/logout') return send(200,{});
      if (req.headers.apikey!=='fixture-service-role') return send(403,{message:'Unauthorized'});
      const [,rest,version,table,fn] = url.pathname.split('/');
      if (rest!=='rest' || version!=='v1') return send(404,{message:'Unknown fixture route'});
      if (table==='rpc' && Object.hasOwn(rpc,fn)) {
        const values = rpc[fn].map(key=>body[key]);
        const placeholders = values.map((_,i)=>'$'+(i+1)).join(',');
        if (fn==='upcoming_departures') return send(200,(await db.query('select * from upcoming_departures('+placeholders+')',values)).rows);
        return send(200,(await db.query('select '+identifier(fn)+'('+placeholders+') as result',values)).rows[0].result);
      }
      if (!tables.has(table)) return send(404,{message:'Unknown fixture table'});
      if (req.method==='POST') {
        const fields = Object.keys(body);
        const values = Object.values(body).map(value=>value!==null && typeof value==='object'?JSON.stringify(value):value);
        await db.query('insert into '+identifier(table)+'('+fields.map(identifier).join(',')+') values('+values.map((_,i)=>'$'+(i+1)).join(',')+')',values);
        return send(201,[]);
      }
      if (req.method==='PATCH') {
        const values=[];
        const assignments=Object.entries(body).map(([key,value])=>{
          values.push(value!==null && typeof value==='object'?JSON.stringify(value):value);
          return identifier(key)+'=$'+values.length;
        });
        const conditions=[];
        for(const [key,query] of url.searchParams) {
          if(!query.startsWith('eq.'))continue;
          values.push(query.slice(3));
          conditions.push(identifier(key)+'=$'+values.length);
        }
        const {rows}=await db.query('update '+identifier(table)+' set '+assignments.join(',')+(conditions.length?' where '+conditions.join(' and '):'')+' returning *',values);
        return send(200,req.headers.accept==='application/vnd.pgrst.object+json'?rows[0]??null:rows);
      }
      if (req.method!=='GET') return send(405,{message:'Unknown fixture method'});
      const values = [];
      const conditions = [];
      for (const [field,query] of url.searchParams) {
        if (!query.startsWith('eq.')) continue;
        const value = query.slice(3);
        values.push(field==='published' || field==='demo' ? value==='true' : value);
        conditions.push(identifier(field)+'=$'+values.length);
      }
      const select = url.searchParams.get('select');
      let sql = 'select '+(select && select!=='*' ? select.split(',').map(identifier).join(',') : '*')+' from '+identifier(table);
      if (conditions.length) sql += ' where '+conditions.join(' and ');
      const order = url.searchParams.get('order');
      if (order) {
        const [key,sort] = order.split('.');
        sql += ' order by '+identifier(key)+(sort==='desc'?' desc':' asc');
      }
      const {rows} = await db.query(sql,values);
      return send(200,req.headers.accept==='application/vnd.pgrst.object+json' ? rows[0] ?? null : rows);
    } catch (error) { send(400,{message:error.message,code:error.code}); }
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  return server;
}
