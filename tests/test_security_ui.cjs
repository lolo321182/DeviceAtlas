const fs = require('fs'), vm = require('vm'), assert = require('assert');
const html = fs.readFileSync('frontend/index.html', 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]);
class Element {
  constructor(id) { this.id=id; this.value=''; this.textContent=''; this.innerHTML=''; this.dataset={}; this.events={}; this.disabled=false; this.classList={add(){},remove(){},toggle(){}}; }
  addEventListener(name, fn) { this.events[name]=fn; }
  setAttribute(){} removeAttribute(){}
}
const elements = Object.fromEntries(ids.map(id => [id,new Element(id)]));
const requests = [];
let platform='Windows', admin=false, job='idle';
const report={collected_at:'2026-01-01T00:00:00Z',protection:{},policy:{},threats_available:true,threats:[{name:'Test',active:true,severity:'Faible'}],detections_available:true,detections:[],notes:[]};
const document = {querySelector(s){return s.startsWith('#') ? elements[s.slice(1)] : null;},querySelectorAll(){return [];},addEventListener(){}};
const window = {location:{hash:''},sessionStorage:{getItem(){return '';}},history:{replaceState(){}},setTimeout(){return 1;},scrollTo(){},AtlasLifetime:{onChange(){}},AtlasI18n:{language(){return 'en';}}};
async function fetch(path, options) {
  requests.push({path,body:options.body ? JSON.parse(options.body) : null});
  let data={};
  if(path==='/api/state') data={status:'idle',progress:0,logs:[]};
  if(path==='/api/history') data={enabled:false,reports:[]};
  if(path==='/api/security/state') data={platform,administrator:admin,job,message:'Ready'};
  if(path==='/api/security/report') data=report;
  if(path==='/api/security/start') { job='running'; data={started:true}; }
  return {ok:true,json:async()=>data};
}
const context=vm.createContext({document,window,URLSearchParams,Intl,Date,console,fetch,setTimeout(){},Blob,URL});
vm.runInContext(fs.readFileSync('frontend/app.js','utf8'),context);
(async()=>{
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(elements['remediate-threats'].disabled,false,'a standard Windows session must be able to request treatment');
  assert.equal(elements['start-fullscan'].disabled,true,'full scan remains admin-only');
  await elements['refresh-security'].events.click();
  assert(requests.some(x=>x.path==='/api/security/report'));
  assert(!requests.some(x=>x.path==='/api/scan'),'refreshing Defender must not start a hardware scan');
  assert.match(elements['security-report'].innerHTML,/Test/);
  await elements['remediate-threats'].events.click();
  assert.deepEqual(requests.find(x=>x.path==='/api/security/start').body,{kind:'remediate',language:'en'});
  assert.equal(elements['remediate-threats'].disabled,true,'disable while action is running');
  job='idle'; platform='Linux'; await vm.runInContext('refreshSecurityState()',context);
  assert.equal(elements['remediate-threats'].disabled,true,'Defender action is Windows only');
  console.log('Security UI: live refresh, standard-user remediation, language, busy and platform guards passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
