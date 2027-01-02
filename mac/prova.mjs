// Prova automatica dell'app su Mac: avvio, pagine, backup, PDF e stampante simulata.
import { spawn, execSync } from 'child_process'; import fs from 'fs'; import os from 'os'; import tls from 'tls'; import path from 'path';
const [bin, out, ver] = process.argv.slice(2), sl = n => new Promise(r => setTimeout(r, n)), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p3d-')); fs.mkdirSync(out, { recursive: true });
let bad = 0; const ok = (n, v, x = '') => { if (!v) bad++; console.log((v ? 'OK   ' : 'NO   ') + n, x); };
fs.writeFileSync(tmp + '/ota.json', '{"repo":"a/b","branch":"main","auto":false}'); fs.writeFileSync(tmp + '/backup.json', JSON.stringify({ auto: true, dir: tmp + '/copie' }));
const p = spawn(bin, ['--user-data-dir=' + tmp, '--remote-debugging-port=9399'], { stdio: ['ignore', 'pipe', 'pipe'] }); let err = ''; p.stderr.on('data', d => err += d);
const kill = setTimeout(() => { console.log('NO   tempo scaduto\n' + err.slice(-1500)); p.kill('SIGKILL'); process.exit(1); }, 150000);
let t; for (let i = 0; i < 120 && !t; i++) { await sl(500); try { t = (await (await fetch('http://127.0.0.1:9399/json')).json()).find(x => /index\.html/.test(x.url)); } catch (e) {} }
ok('il programma si avvia', t); if (!t) { console.log(err.slice(-1500)); process.exit(1); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const q = new Map();
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { q.get(d.id)?.(d.result); q.delete(d.id); } if (d.method === 'Runtime.exceptionThrown') ok('nessun errore nella pagina', false, d.params.exceptionDetails.exception?.description); };
const cmd = (method, params = {}) => new Promise(r => { q.set(++id, r); ws.send(JSON.stringify({ id, method, params })); setTimeout(() => r({ result: { value: 'TEMPO SCADUTO' } }), 20000); });
const ev = async e => { const r = await cmd('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.result.value; };
const shot = async n => { const r = await cmd('Page.captureScreenshot'); if (r.data) fs.writeFileSync(out + '/' + n, Buffer.from(r.data, 'base64')); };
await cmd('Runtime.enable'); await sl(3000);
const i = await ev('api.otaInfo().then(i=>i.version+" "+i.shell)'); ok('versione', i === '3000.' + ver + ' 6', i);
await ev(`window.alert=m=>{window.__al=m};db.clients=[{id:'c1',name:'Cliente di prova'}];db.materials=[{id:'m1',name:'PLA Basic',type:'PLA',color:'#00b1b7',costKg:22,stock:780,alert:200,cap:1000,density:1.24}];db.printers=[{id:'p1',name:'Bambu Lab A1',costHour:.08,watts:120,preheatWh:30}];db.quotes=[{id:'q1',num:1,date:new Date().toISOString().slice(0,10),clientId:'c1',title:'Prova',status:'Completato',extras:[],disc:0,ship:0,items:[{name:'Vaso',matId:'m1',prId:'p1',pfId:'',g:100,h:5,qty:1,min:0}]}];save();1`);
for (const v of ['quotes', 'clients', 'materials', 'printers', 'profiles', 'extras', 'set', 'dash']) { await ev(`go('${v}')`); await sl(250); ok('pagina ' + v, await ev("$('main').innerText.length>20")); }
ok('barra di sistema su Mac', await ev("!document.documentElement.classList.contains('tb')")); ok('finestra di slicing', await ev("(async()=>{openQ('q1');await sliceDlg(['/tmp/prova.stl']);const r=$('#dlg').open&&!!$('#slg')&&!$('#slg').disabled;$('#dlg').close();return r})()"));
ok('totale calcolato', await ev('calc(db.quotes[0]).total>0')); ok('backup', await ev('bkRun(true).then(()=>api.backupInfo()).then(i=>i.list.length>0)'));
// stampante simulata
const sn = '01P00A000000001'; execSync(`openssl req -x509 -newkey rsa:2048 -nodes -keyout ${tmp}/k -out ${tmp}/c -days 2 -subj /CN=${sn}`, { stdio: 'ignore' });
const srv = tls.createServer({ key: fs.readFileSync(tmp + '/k'), cert: fs.readFileSync(tmp + '/c') }, s => { s.on('error', () => {}); s.on('data', b => { const k = b[0] >> 4; if (k === 1) s.write(Buffer.from([32, 2, 0, b.includes('12345678') ? 0 : 5])); if (k === 8) s.write(Buffer.from([144, 3, 0, 1, 0])); if (k === 12) s.write(Buffer.from([208, 0]));
  if (k === 3) { const o = Buffer.from('device/' + sn + '/report'), l = Buffer.alloc(2); l.writeUInt16BE(o.length); const y = Buffer.concat([l, o, Buffer.from(JSON.stringify({ print: { gcode_state: 'RUNNING', subtask_name: 'Vaso', layer_num: 120, total_layer_num: 300, mc_percent: 42, mc_remaining_time: 52, nozzle_temper: 220, bed_temper: 60 } }))]); const h = [48]; let n = y.length; do { let d = n % 128; n >>= 7; if (n) d |= 128; h.push(d); } while (n); s.write(Buffer.concat([Buffer.from(h), y])); } }); }).listen(8883, '127.0.0.1');
const r = await ev(`api.printerSet({ip:'127.0.0.1',serial:'${sn}',code:'12345678'}).then(JSON.stringify)`); await sl(4000); ok('stampante simulata', await ev("PRN.state=='ok'&&$('#n3l').textContent=='120 / 300'"), r);
const f = fs.existsSync(tmp + '/printer.json') ? fs.readFileSync(tmp + '/printer.json', 'utf8') : ''; ok('codice cifrato', f && !f.includes('12345678') && JSON.parse(f).code.length > 10);
await shot('dashboard.png'); await ev("setMode('light');openQ('q1')"); await sl(1500); await shot('preventivo.png');
ok('nessun errore del programma', !/Uncaught|TypeError|ReferenceError/.test(err), err.match(/.*(Uncaught|TypeError|ReferenceError).*/)?.[0] || '');
clearTimeout(kill); srv.close(); p.kill(); await sl(1000); p.kill('SIGKILL'); process.exit(bad ? 1 : 0);
