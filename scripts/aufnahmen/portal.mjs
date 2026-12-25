// Bilder des Zuschauer-Portals: portal.mjs <de|en> [nur…] (über portal.sh aufrufen)
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE); const lang=process.argv[2], D=lang==='de', nur=process.argv.slice(3);
process.chdir(process.env.AUFNAHME_DIR);
const name=D?'resi':'daisy', U='https://tv.example.org', T=(d,e)=>D?d:e;
// Der Demo-Server hat nur einen Port. X-SC-Front setzt sonst der vorgelagerte Caddy auf Port 443.
const b=await chromium.launch({executablePath:process.env.CHROME_H264,args:['--headless=new','--no-sandbox','--autoplay-policy=no-user-gesture-required','--host-resolver-rules=MAP tv.example.org:443 127.0.0.1:8443']});
let fehler=0;
async function geraet(art){
  const handy=art==='m';
  const x=await b.newContext({viewport:handy?{width:390,height:800}:{width:1360,height:850},deviceScaleFactor:handy?2.4:1.5,isMobile:handy,hasTouch:handy,ignoreHTTPSErrors:true,locale:D?'de-DE':'en-GB',timezoneId:'Europe/Vienna',colorScheme:'dark',extraHTTPHeaders:{'X-SC-Front':'device'}});
  const p=await x.newPage(); p.setDefaultTimeout(12000);
  await p.addInitScript(l=>{localStorage.setItem('sf.theme','dark');localStorage.setItem('sf.lang',l)},lang);
  const foto=async(n,f)=>{ if(nur.length&&!nur.includes(`${art}-${n}`)) return;
    const q=`shots/w-${lang}-${art}-${n}`; try{await f();await p.waitForTimeout(500);await p.screenshot({path:q+'.png'});console.log('ok',art,n)}catch(e){fehler++;console.log('FEHLER',art,n,String(e).split('\n')[0]);await p.screenshot({path:q+'-FEHLER.png'})}};
  const go=async u=>{await p.goto(U+u);await p.waitForTimeout(2000)};
  // Bild läuft wirklich: Zeit schreitet voran
  const laeuft=async()=>{await p.waitForFunction(()=>{const v=document.querySelector('video');return v&&v.readyState>=3&&v.currentTime>0&&!v.paused&&v.videoWidth>0},null,{timeout:40000});await p.waitForTimeout(2500)};
  const bedienung=async()=>{if(handy)await p.touchscreen.tap(195,200).catch(()=>{});else{await p.mouse.move(800,300);await p.mouse.move(820,310)}};
  const sender=async n=>{const h=await p.evaluate(async n=>(await(await fetch('/api/player/lineup')).json()).channels.find(c=>c.name===n)?.slug,n);if(!h)throw new Error('Sender fehlt: '+n);await go('/player/'+encodeURIComponent(h))};
  await go('/login'); await foto('login',async()=>{});
  await p.fill('input[autocomplete="username"]',name); await p.fill('input[type="password"]',process.env.DEMO_PASSWORD); await p.press('input[type="password"]','Enter'); await p.waitForSelector('.po-shell');
  const doku=T('Kosmos Kuh','Cosmos Cow'), koch=T('Heu & Herd','Hay & Hearth');
  await foto('player',async()=>{await sender(doku);await laeuft();await bedienung()});
  await foto('back',async()=>{await sender(koch);await laeuft();await bedienung();
    const r=await p.locator('.pl-track').boundingBox(); const ziel=r.x+r.width*.45, y=r.y+r.height/2;
    if(handy)await p.touchscreen.tap(ziel,y);else await p.mouse.click(ziel,y);
    await p.waitForTimeout(1500);await laeuft();await bedienung();if(!handy){await p.mouse.move(r.x+r.width*.3,y);await p.waitForTimeout(900)}});
  await foto('panel',async()=>{await sender(doku);await laeuft();await bedienung();await p.locator(`button[aria-label="${T('Programm','Guide')}"]`).last().click();await p.waitForTimeout(800)});
  if(handy)await foto('rail',async()=>{await sender(doku);await laeuft();await bedienung();await p.locator('.pl-rail-toggle').click();await p.waitForTimeout(600)});
  await foto('teletext',async()=>{await sender(doku);await laeuft();await bedienung();await p.locator('button[aria-label="'+T('Videotext','Teletext')+'"]').first().click();await p.waitForTimeout(2500)});
  await foto('home',()=>go('/')); await foto('guide',()=>go('/guide'));
  await foto('day',async()=>{await go('/guide');await p.getByRole('tab').nth(1).click();await p.waitForTimeout(1500)});
  await foto('devices',()=>go('/devices')); await foto('recordings',()=>go('/recordings')); await foto('downloads',()=>go('/downloads')); await foto('access',()=>go('/access'));
  await x.close();
}
await geraet('d'); await geraet('m'); await b.close(); process.exit(fehler?1:0);
