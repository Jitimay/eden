import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { expect } from '@playwright/test';
import { fixtureDatabase,fixtureServer,staffEmail,staffPassword } from './fixture-server.mjs';

async function freePort() {
  const socket = createServer();
  socket.listen(0,'127.0.0.1');
  await once(socket,'listening');
  const port = socket.address().port;
  await new Promise(resolve=>socket.close(resolve));
  return port;
}

test('mobile bilingual navigation and booking workflow', {timeout:120000},async ()=>{
  const db = await fixtureDatabase();
  let server, app, browser;
  try {
    server = await fixtureServer(db);
    const port = await freePort();
    const base = 'http://127.0.0.1:'+port;
    const env = {...process.env,NODE_ENV:'development',NEXT_TELEMETRY_DISABLED:'1',
      SITE_URL:base,SUPABASE_URL:'http://127.0.0.1:'+server.address().port,
      SUPABASE_PUBLISHABLE_KEY:'fixture-publishable',SUPABASE_SERVICE_ROLE_KEY:'fixture-service-role',
      EDEN_DEMO:'true',RESEND_API_KEY:'',RESERVATION_FROM_EMAIL:''};
    app = spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--webpack','--hostname','127.0.0.1','--port',String(port)],{env,stdio:['ignore','pipe','pipe']});
    let logs='';
    app.stdout.on('data',chunk=>logs+=chunk);
    app.stderr.on('data',chunk=>logs+=chunk);
    let ready = false;
    for (let attempt=0;attempt<70;attempt++) {
      try { ready = (await fetch(base+'/robots.txt')).ok; } catch { /* Waiting for the app. */ }
      if (ready || app.exitCode!==null) break;
      await delay(500);
    }
    assert.ok(ready,logs);
    browser = await chromium.launch(process.env.EDEN_BROWSER_CHANNEL ? {channel:process.env.EDEN_BROWSER_CHANNEL} : {});
    const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const check = async (url, heading) => {
      await page.goto(base+url);
      await expect(page.getByRole('heading',{name:heading,exact:true})).toBeVisible();
    };
    const checkTours = async () => {
      const cards = page.locator('.eden-packages article');
      const prices = [700,800,700,700,600,600,700,500];
      await expect(cards).toHaveCount(prices.length);
      for (const [i,card] of (await cards.all()).entries()) {
        const id = await card.getAttribute('id');
        const name = await card.locator('h2, h3').innerText();
        const poster = card.locator('.tour-art img');
        await poster.scrollIntoViewIfNeeded();
        await expect(poster).toBeVisible();
        await poster.evaluate(img=>img.decode());
        assert.ok(decodeURIComponent(await poster.getAttribute('src')).includes('/eden/'+id+'.webp'));
        await expect(card.locator('.tour-price')).toContainText(String(prices[i]));
        await expect(card.locator('.button')).toHaveAttribute('href',new RegExp('package='+id+'$'));
        const chat = new URL(await card.locator('.text-link').getAttribute('href'));
        assert.equal(chat.origin+chat.pathname,'https://wa.me/25766930808');
        assert.ok(chat.searchParams.get('text').includes(name));
      }
    };
    try {
      await check('/','Le Burundi, au grand air.');
      await expect(page.locator('html')).toHaveAttribute('lang','fr');
      const overflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth);
      assert.equal(overflow,false);
      await page.getByText('Menu',{exact:true}).click();
      await page.getByRole('link',{name:'Expériences',exact:true}).click();
      await expect(page.getByRole('heading',{name:'Expériences',exact:true})).toBeVisible();
      const demo = page.getByRole('link',{name:/DÉMO — Sortie à Karera/}).first();
      await expect(demo).toBeVisible();
      const tripUrl = await demo.getAttribute('href');
      const departure = new URL(tripUrl,base).searchParams.get('departure');
      await check(tripUrl,'DÉMO — Sortie à Karera');
      await page.getByRole('link',{name:'English',exact:true}).click();
      await expect(page).toHaveURL(base+tripUrl.replace('/fr/','/en/'));
      await expect(page.locator('html')).toHaveAttribute('lang','en');
      await expect(page.getByRole('heading',{name:'DEMO — Karera outing',exact:true})).toBeVisible();
      await expect(page.getByLabel('Departure',{exact:true})).toHaveValue(departure);
      await page.getByLabel('Number of guests').fill('2');
      await page.getByLabel('Full name').fill('Demo Guest');
      await page.getByLabel('Email or phone').fill('guest@example.invalid');
      await page.getByRole('button',{name:'Request reservation'}).click();
      await expect(page.getByRole('status')).toContainText('Reservation requested');
      const reference = (await db.query('select id from reservations')).rows[0].id;
      await expect(page.getByRole('status')).toContainText(reference);
      await check('/admin','Staff sign-in');
      await page.getByLabel('Email',{exact:true}).fill(staffEmail);
      await page.getByLabel('Password',{exact:true}).fill(staffPassword);
      await page.getByRole('button',{name:'Sign in'}).click();
      await expect(page.getByRole('heading',{name:'Staff dashboard'})).toBeVisible();
      await expect(page.getByText('Policies awaiting approved copy')).toBeVisible();
      await expect(page.getByText('Demo Guest · requested')).toBeVisible();
      await page.getByRole('button',{name:'Confirm',exact:true}).click();
      await expect(page.getByText('Demo Guest · confirmed')).toBeVisible();
      assert.equal((await db.query('select status from reservations where id=$1',[reference])).rows[0].status,'confirmed');
      await check(tripUrl.replace('/fr/','/en/'),'DEMO — Karera outing');
      await expect(page.getByText('Sold out',{exact:true})).toBeVisible();
      const selector = page.getByLabel('Departure',{exact:true});
      await expect(selector).toHaveValue('');
      await expect(page.getByRole('button',{name:'Request reservation'})).toBeDisabled();
      await selector.selectOption({index:1});
      await expect(page.locator('.booking-summary')).toContainText('Spots available');
      await expect(page.getByRole('button',{name:'Request reservation'})).toBeEnabled();
      await check('/en/private-trips','Private trips');
      for (const [label,value] of [['Preferred dates','January (fixture)'],['Experience of interest','Karera'],['Transport needs','Group pickup'],['Full name','Demo Organizer'],['Email or phone','organizer@example.invalid']]) {
        await page.getByLabel(label,{exact:true}).fill(value);
      }
      await page.getByRole('button',{name:'Send',exact:true}).click();
      await expect(page.getByRole('status')).toContainText('Message received');
      await check('/fr/contact','Contact');
      await page.getByLabel('Nom complet').fill('Contact Démo');
      await page.getByLabel('E-mail ou téléphone').fill('contact@example.invalid');
      await page.getByLabel('Message',{exact:true}).fill('Message de vérification locale.');
      await page.getByRole('button',{name:'Envoyer',exact:true}).click();
      await expect(page.getByRole('status')).toContainText('Message reçu');
      const attempt = (website='')=>page.request.post(base+'/api/submissions',{data:{
        kind:'contact',locale:'en',name:'Rate Test',contact:'limit@example.invalid',message:'Local test',website
      }});
      assert.equal((await attempt('bot')).status(),400);
      for (let i=0;i<6;i++) assert.equal((await attempt()).status(),200);
      assert.equal((await attempt()).status(),429);
      assert.equal((await db.query("select count(*)::int as n from inquiries where details->>'name'='Rate Test'")).rows[0].n,6);
      await check('/admin','Staff dashboard');
      await expect(page.getByText('Demo Organizer')).toBeVisible();
      await expect(page.getByText('Contact Démo')).toBeVisible();
      await check('/fr/circuits','Circuits pour deux');
      await checkTours();
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth),false);
      await page.locator('#kibira summary').focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('#kibira details p')).toBeVisible();
      await page.keyboard.press('Tab');
      await expect(page.locator('#kibira .button')).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('input[name=interest]')).toHaveValue('Kibira');
      await expect(page.locator('input[name=guests]')).toHaveValue('2');
      await page.getByRole('link',{name:'English',exact:true}).click();
      await expect(page.getByLabel('Experience of interest')).toHaveValue('Kibira');
      await check('/en/about','About');
      await page.locator('#events button').first().click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.getByRole('button',{name:'Next',exact:true}).click();
      await expect(page.getByRole('dialog')).toContainText('Players');
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await page.setViewportSize({width:1366,height:900});
      await check('/en/packages','Tours for two');
      await checkTours();
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth),false);
      await check('/en/experiences/adventure-brunch-karera','Behind the campaign');

      await check('/admin','Staff dashboard');
      const destination=page.locator('#destinations > details').filter({has:page.locator('summary',{hasText:'Karera Falls'})}).first();
      await destination.locator(':scope > summary').click();
      const destinationSeo=destination.locator('details.admin-seo').nth(1);
      await destinationSeo.locator('summary').click();
      await destinationSeo.getByLabel('SEO title').fill('Custom Karera Falls title for Eden Global Travels');
      await destinationSeo.getByLabel('SEO description').fill('Custom description for Karera Falls.');
      await destinationSeo.getByLabel('Social sharing image URL').fill('/destinations/burundi-gitega.webp');
      await destination.getByRole('button',{name:'Save',exact:true}).click();
      await expect(page.getByText('Saved.',{exact:true})).toBeVisible();
      await page.goto(base+'/en/discover/karera');
      await expect(page).toHaveTitle('Custom Karera Falls title for Eden Global Travels');
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content','Custom description for Karera Falls.');
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',base+'/destinations/burundi-gitega.webp');
      await page.goto(base+'/fr/decouvrir/karera');
      await expect(page).toHaveTitle(/Chutes de Karera/);

      await check('/admin','Staff dashboard');
      const settings=page.locator('#settings > details');
      await settings.locator(':scope > summary').click();
      const settingsSeo=settings.locator('details.admin-seo').first();
      await settingsSeo.locator(':scope > summary').click();
      const contactSeo=settingsSeo.locator('details').filter({has:page.locator('input[name="fr_seo_contact_title"]')});
      await contactSeo.locator('summary').click();
      await contactSeo.getByLabel('SEO title').fill('Custom contact title for Eden Global Travels');
      await settings.getByRole('button',{name:'Save',exact:true}).click();
      await expect(page.getByText('Saved.',{exact:true})).toBeVisible();
      await page.goto(base+'/fr/contact');
      await expect(page).toHaveTitle('Custom contact title for Eden Global Travels');

      await check('/admin','Staff dashboard');
      const reopened=page.locator('#destinations > details').filter({has:page.locator('summary',{hasText:'Karera Falls'})}).first();
      await reopened.locator(':scope > summary').click();
      const reopenedSeo=reopened.locator('details.admin-seo').nth(1);
      await reopenedSeo.locator('summary').click();
      await reopenedSeo.getByLabel('SEO title').fill('');
      await reopenedSeo.getByLabel('SEO description').fill('');
      await reopenedSeo.getByLabel('Social sharing image URL').fill('');
      await reopened.getByRole('button',{name:'Save',exact:true}).click();
      await expect(page.getByText('Saved.',{exact:true})).toBeVisible();
      await page.goto(base+'/en/discover/karera');
      await expect(page).toHaveTitle(/Karera Falls \| Visit Burundi/);
    } catch (error) {
      console.error(logs);
      throw error;
    }
  } finally {
    await browser?.close();
    if (app && app.exitCode===null) {
      const closed = once(app,'exit');
      app.kill();
      await closed;
    }
    if (server) await new Promise(resolve=>server.close(resolve));
    await db.close();
  }
});
