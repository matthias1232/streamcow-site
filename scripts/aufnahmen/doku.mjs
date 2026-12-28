// Bilder für die Doku: doku.mjs <de|en> [nur…], legt shots/d-<Sprache>-* an (PLAYWRIGHT_MODULE, CHROME_PATH). Vorher aufsetzen.sh
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE); const lang=process.argv[2]||'de', D=lang==='de', nur=process.argv.slice(3); if(!D&&lang!=='en') throw new Error('Web-Oberfläche nur de/en');
process.chdir(process.env.AUFNAHME_DIR);
const T=(d,e)=>D?d:e, U='https://tv.example.org:8443';
const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--host-resolver-rules=MAP tv.example.org 127.0.0.1','--no-sandbox']});
const x=await b.newContext({viewport:{width:1360,height:850},deviceScaleFactor:1.5,ignoreHTTPSErrors:true,locale:D?'de-DE':'en-GB',timezoneId:'Europe/Vienna'}); const p=await x.newPage(); p.setDefaultTimeout(6000);
await p.addInitScript(l=>{localStorage.setItem('sf.theme','dark');localStorage.setItem('sf.lang',l)},lang);
let fehler=0;
const foto=async(n,f)=>{if(nur.length&&!nur.includes(n))return;try{const o=await f()||{};await p.waitForTimeout(700);await p.screenshot({path:`shots/d-${lang}-${n}.png`,...o});console.log('ok',n)}catch(e){fehler++;console.log('FEHLER',n,String(e).split('\n')[0]);await p.screenshot({path:`shots/d-${lang}-${n}-FEHLER.png`})}};
// Nur das Fenster, mit etwas Rand
const dialog=async()=>{await p.evaluate(()=>{document.activeElement.blur();for(const i of document.querySelectorAll('input,textarea')){i.spellcheck=false;const v=i.value;i.value='';i.value=v}});await p.waitForTimeout(500);const r=await p.getByRole('dialog').last().boundingBox();return {clip:{x:r.x-24,y:Math.max(0,r.y-24),width:r.width+48,height:Math.min(850,r.height+48)}}};
const felder=async w=>{for(const [n,v] of w){const l=p.getByRole('dialog').last().getByLabel(n).first();await l.fill(v)}};
const go=async u=>{await p.goto(U+u);await p.waitForTimeout(1800)};
const knopf=(d,e)=>p.locator('main').getByRole('button',{name:T(d,e)}).first().click();
const reiter=(d,e)=>p.locator('main').getByRole('tab',{name:T(d,e)}).click();
await foto('login',async()=>{await p.goto(U+'/login');await p.waitForSelector('#username')});
await p.goto(U+'/login'); await p.fill('#username','demo'); await p.fill('#password',process.env.DEMO_PASSWORD); await p.press('#password','Enter'); await p.waitForSelector('.sf-sidebar');

await foto('users',()=>go('/users'));
await foto('user-add',async()=>{await go('/users');await knopf(/Nutzer anlegen/,/(Add|Create|New) user/);await felder([[T(/Benutzername/,/Username/),T('berta','clara')],[T(/Passwort/,/Password/),'MuhMuhMuh1']]);return dialog()});
await foto('packages',()=>go('/packages'));
await foto('package-edit',async()=>{await go('/packages');await knopf(/Paket anlegen/,/(Add|Create|New) package/);await felder([[/^Name/,T('Gäste','Guests')]]);return dialog()});
await foto('proxy-add',async()=>{await go('/egress');await p.locator('main').getByRole('button',{name:/Proxy/}).last().click();await felder([[/^Name/,T('Österreich','Austria')],[T(/Adresse/,/Address/),'socks5h://192.0.2.10:1080']]);return dialog()});
await foto('dns-add',async()=>{await go('/dns');await knopf(/DNS-Set anlegen/,/DNS set/);await felder([[/^Name/,'SmartDNS'],[/^Primary/,'203.0.113.53'],[/^Secondary/,'203.0.113.54']]);return dialog()});
// Seite mit angelegtem Set, legt es bei Bedarf an
await foto('dns',async()=>{await go('/dns');if(!await p.locator('main').getByText('203.0.113.53').count()){await knopf(/DNS-Set anlegen/,/DNS set/);await felder([[/^Name/,'SmartDNS'],[/^Primary/,'203.0.113.53'],[/^Secondary/,'203.0.113.54']]);await p.getByRole('dialog').last().getByRole('button',{name:T('Speichern','Save')}).click();await go('/dns')}});
await foto('epg-add',async()=>{await go('/epg-sources');await knopf(/Quelle anlegen/,/(Add|Create|New) source/);await felder([[/^Name/,T('Alm-Programm','Farm guide')],[/^URL/,'https://epg.example.org/epg.xml']]);return dialog()});
await foto('kodi',async()=>{await go('/kodi');return {clip:{x:0,y:0,width:1360,height:545}}});
await foto('pair',async()=>{await go('/devices');await knopf(/Gerät koppeln/,/Pair/);return dialog()});
await foto('access-stream',()=>go('/stream-access'));
await foto('list-add',async()=>{await go('/channel-lists');await knopf(/Neue Liste/,/New list/);await felder([[/^Name/,T('Wohnzimmer VLC','Living room VLC')]]);await p.getByRole('dialog').last().getByLabel('Player').first().selectOption({label:'VLC'}).catch(async()=>{await p.getByRole('dialog').last().getByLabel('Player').first().click();await p.getByRole('option',{name:/VLC/}).first().click()});return dialog()});
await foto('log',async()=>{await go('/system');await reiter(/^Log/,/^Log/);const t=await p.locator('main').getByRole('tablist').first().boundingBox();return {clip:{x:235,y:t.y-10,width:1125,height:365}}});
await foto('set-accounts',()=>go('/settings'));
await foto('set-rec',async()=>{await go('/settings');await reiter(/Aufnahmen/,/Recordings/);return {clip:{x:0,y:0,width:1360,height:600}}});
await foto('set-auto',async()=>{await go('/settings');await reiter(/Automatik/,/Automat/)});
await foto('set-access',async()=>{await go('/settings');await reiter(/Zugang/,/Access/)});
await foto('quality',async()=>{await go('/channels');await reiter(/Qualität/,/Quality/)});
await foto('assign',()=>go('/assign'));
await foto('stats',()=>go('/stats'));
await foto('src-m3u',async()=>{await go('/providers');await knopf(/Provider hinzufügen/,/Add provider/);await p.waitForTimeout(500);await p.locator('button').filter({hasText:T('Eigene M3U','Own M3U')}).first().click();await p.waitForTimeout(900)});
await foto('src-edit',async()=>{await go('/providers');await reiter(/Eigene Quellen/,/Own sources/);await p.locator('main').getByRole('button',{name:T('Einstellungen','Settings'),exact:true}).first().click();await felder([[/^Link/,'https://iptv.example.org/list.m3u'],[/EPG/,'https://iptv.example.org/epg.xml']]);return dialog()});
await b.close(); process.exit(fehler?1:0);
