const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('frontend/index.html','utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
class Element{constructor(id){this.id=id;this.checked=false;this.value='';this.events={};this.dataset={};this.classList={add(){},remove(){},toggle(){}};}addEventListener(n,f){this.events[n]=f;}setAttribute(){}removeAttribute(){}}
const elements=Object.fromEntries(ids.map(id=>[id,new Element(id)]));
const requests=[];let accepts=false,confirms=0;
const document={querySelector:s=>s.startsWith('#')?elements[s.slice(1)]||null:null,querySelectorAll:()=>[],addEventListener(){}};
const window={location:{hash:''},sessionStorage:{getItem(){return '';}},history:{replaceState(){}},setTimeout(){},scrollTo(){},confirm(){confirms++;return accepts;},AtlasLifetime:{onChange(){}}};
const fetch=(path,options)=>{if(path==='/api/scan'){requests.push(JSON.parse(options.body));return Promise.resolve({ok:true,json:async()=>({started:true})});}return new Promise(()=>{});};
const context=vm.createContext({document,window,URLSearchParams,Intl,Date,console,fetch,setTimeout(){},Blob,URL});
vm.runInContext(fs.readFileSync('frontend/app.js','utf8'),context);
(async()=>{
  assert.equal(elements['include-deep-scan'].checked,false);
  elements['include-deep-scan'].checked=true;
  await elements['scan-btn'].events.click();
  assert.equal(confirms,1); assert.equal(requests.length,0);
  accepts=true; await elements['scan-btn'].events.click();
  assert.equal(requests.length,1); assert.deepEqual(requests[0],{extended:true,consent:true});
  elements['include-deep-scan'].checked=false; await elements['scan-btn'].events.click();
  assert.equal(confirms,2); assert.deepEqual(requests[1],{extended:false,consent:false});
  console.log('Deep scan UI: disabled by default, declining sends nothing, consent and normal scan passed.');
})().catch(e=>{console.error(e);process.exitCode=1;});
