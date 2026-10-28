// Exercises the shared mobile UI with Android and iOS native bridges simulated.
const fs = require("fs");
const vm = require("vm");
const html = fs.readFileSync("mobile/shared/index.html", "utf8");
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));

function run(platform) {
  const elements = {};
  class FakeClassList {
    constructor() { this.values = new Set(); }
    add(x) { this.values.add(x); }
    remove(x) { this.values.delete(x); }
    toggle(x, enabled) { if (enabled === undefined) enabled = !this.values.has(x); enabled ? this.add(x) : this.remove(x); }
  }
  class Element {
    constructor(id) { this.id=id; this.value=["repair-device","repair-category"].includes(id)?"all":""; this.textContent=""; this.innerHTML=""; this.events={}; this.dataset={}; this.checked=false; this.classList=new FakeClassList(); }
    addEventListener(name, fn) { this.events[name]=fn; }
    dispatchEvent(event) { this.events[event.type]?.(event); }
    setAttribute(key, value) { this[key]=value; }
    scrollIntoView() {}
  }
  for (const id of ids) elements[id]=new Element(id);
  const tabs=["diagnostic","repair","limits"].map(name => {const el=new Element("tab-"+name);el.dataset.page=name;return el;});
  const pages=["diagnostic","repair","limits"].map(name => elements["page-"+name]);
  const document={listeners:{},querySelector(s){ if(!s.startsWith("#")) return null; const id=s.slice(1); if(!elements[id]&&id.startsWith("repair-answer-")) elements[id]=new Element(id); return elements[id]||null; },querySelectorAll(s){return s===".tab"?tabs:s===".page"?pages:[];},addEventListener(name,fn){(this.listeners[name]??=[]).push(fn);}};
  const sample={schema_version:1,platform:platform==="android"?"Android":"iOS",device_type:platform==="android"?"android":"iphone",metrics:[{label:"Modèle",value:"<test>",source:"Système"},{label:"Capacité maximale",value:null,unit:"%",source:"Non communiquée"}]};
  const sent=[];
  const window={scrollTo(){},confirm(){return true;}};
  let enabled=false;const saved=[];
  const state=()=>({enabled,count:saved.length,reports:saved.slice(-50)});
  const context=vm.createContext({window,document,Event:class{constructor(type){this.type=type;}},console,Set});
  if(platform==="android") window.AtlasNative={snapshot(){if(enabled)saved.push({...sample});return JSON.stringify({...sample});},shareReport(text){sent.push(text);},historyState(){return JSON.stringify(state());},setHistoryEnabled(v){enabled=v;return JSON.stringify(state());},clearHistory(){saved.length=0;return JSON.stringify(state());}};
  else window.webkit={messageHandlers:{atlas:{postMessage(body){if(body.action==="snapshot"){if(enabled)saved.push({...sample});window.deviceAtlasReceive({...sample});}else if(body.action==="share")sent.push(body.report);else if(body.action==="history_enable"){enabled=body.enabled;window.deviceAtlasHistoryReceive(state());}else if(body.action==="history_state")window.deviceAtlasHistoryReceive(state());else if(body.action==="history_clear"){saved.length=0;window.deviceAtlasHistoryReceive(state());}}}}};
  for(const file of ["lifetime.js","app.js","repair_catalog.js","repair.js"]) vm.runInContext(fs.readFileSync("mobile/shared/"+file,"utf8"),context,{filename:file});
  document.listeners.DOMContentLoaded.forEach(fn=>fn());
  elements.scan.events.click();
  if(!elements.metrics.innerHTML.includes("&lt;test&gt;")||!elements.metrics.innerHTML.includes("Non disponible")) throw Error(platform+": rendering or escaping failed");
  if(elements["repair-device"].value!==sample.device_type) throw Error(platform+": automatic device filter failed");
  if(saved.length!==0) throw Error(platform+": history must be disabled by default");
  elements["mobile-history-toggle"].checked=true;elements["mobile-history-toggle"].events.change({target:elements["mobile-history-toggle"]});
  elements.scan.events.click();
  if(saved.length!==1||!elements["mobile-history-status"].textContent.includes("1 relevé"))throw Error(platform+": opt-in history failed");
  elements["life-age"].value="3";elements["life-min"].value="6";elements["life-max"].value="8";elements["life-apply"].events.click();
  if(!elements["life-user-result"].textContent.includes("3.0 à 5.0"))throw Error(platform+": hypothetical scenario failed");
  elements["share-report"].events.click();
  if(sent.length!==1||JSON.parse(sent[0]).platform!==sample.platform||JSON.parse(sent[0]).user_assumptions.theoretical_scenario.is_prediction!==false) throw Error(platform+": native share action failed");
  elements["mobile-history-clear"].events.click();if(saved.length!==0)throw Error(platform+": confirmed history deletion failed");
  elements["repair-search"].value="mon écran en 4 morceaux";elements["repair-search"].events.input();
  if(!elements["repair-list"].innerHTML.includes("screen_shattered")) throw Error(platform+": mobile repair lookup failed");
  tabs[1].events.click();if(!elements["page-repair"].classList.values.has("active"))throw Error(platform+": mobile navigation failed");
}
run("android");run("ios");
console.log("Mobile UI: native bridges, escaped data, unavailable values, sharing, filters and repair search passed (DOM simulated).");
