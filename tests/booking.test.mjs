import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { fixtureDatabase } from './fixture-server.mjs';

test('migrations enforce booking state, duplicate requests, and capacity',async ()=>{
  const db = await fixtureDatabase();
  try {
    assert.equal((await db.query('select slug from destinations where published')).rows.length,9);
    assert.equal((await db.query('select * from upcoming_departures(false)')).rows.length,0);
    const [departure] = (await db.query('select * from upcoming_departures(true)')).rows;
    assert.equal(departure.remaining,2);
    const key = randomUUID();
    const request = (id,name,guests=2,demo=true) => db.query(
      'select request_reservation($1,$2,$3,$4,$5,$6,$7,$8,$9) as booking',[id,departure.id,guests,name,'demo@example.invalid','en',demo,departure.price_bif,departure.starts_at]
    ).then(result=>result.rows[0].booking);
    await assert.rejects(request(randomUUID(),'Demo excluded',1,false),/unavailable/);
    const first = await request(key,'First guest');
    const quote = (await db.query('select unit_price_bif,total_bif,quoted_start from reservations where id=$1',[first.id])).rows[0];
    assert.equal(Number(quote.total_bif),40000);
    assert.equal(quote.unit_price_bif,20000);
    assert.deepEqual(quote.quoted_start,departure.starts_at);
    for (const [field, value, reason] of [
      ['closed','true',/unavailable/], ['published','false',/unavailable/],
      ['starts_at',"now()-interval '1 day'",/unavailable/],
      ['starts_at',"now()+interval '5 days'",/quote_changed/],
      ['price_bif','25000',/quote_changed/]
    ]) {
      await db.exec('begin');
      await db.query('update departures set '+field+'='+value+' where id=$1',[departure.id]);
      await assert.rejects(db.query("select change_reservation($1,'confirmed')",[first.id]),reason);
      await db.exec('rollback');
    }
    const retry = await request(key,'First guest');
    assert.equal(retry.id,first.id);
    assert.equal(retry.created,false);
    await assert.rejects(request(key,'Different guest'),/key_conflict/);
    const second = await request(randomUUID(),'Second guest');
    const change = (id,status) => db.query('select change_reservation($1,$2)',[id,status]);
    const outcomes = await Promise.allSettled([change(first.id,'confirmed'),change(second.id,'confirmed')]);
    assert.equal(outcomes.filter(result=>result.status==='fulfilled').length,1);
    assert.match(outcomes.find(result=>result.status==='rejected').reason.message,/capacity/);
    const winner = outcomes[0].status==='fulfilled'?first:second;
    assert.equal((await db.query('select * from upcoming_departures(true) where id=$1',[departure.id])).rows[0].remaining,0);
    await assert.rejects(request(randomUUID(),'Sold out'),/capacity/);
    await assert.rejects(db.query('update departures set capacity=1 where id=$1',[departure.id]),/capacity/);
    await assert.rejects(change(winner.id,'declined'),/invalid_transition/);
    await change(winner.id,'cancelled');
    const third = await request(randomUUID(),'Third guest');
    await change(third.id,'declined');
    await db.query('update departures set closed=true where id=$1',[departure.id]);
    await assert.rejects(request(randomUUID(),'Closed departure'),/unavailable/);
    await db.exec('set role anon');
    await assert.rejects(db.query('select * from reservations'),/permission denied/);
    await assert.rejects(db.query('select * from upcoming_departures(true)'),/permission denied/);
  } finally { await db.close(); }
});
