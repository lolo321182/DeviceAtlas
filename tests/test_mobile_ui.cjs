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
    constructor(id) { this.id=id; this.value=["repair-device","repair-category"].includes(id)?"all":""; this.textContent=""; this.innerHTML=""; this.events={}; this.dataset={}; this.classList=new FakeClassList(); }
    addEventListener(name, fn) { this.events[name]=fn; }
    dispatchEvent(event) { this.events[event.type]?.(event); }
    setAttribute(key, value) { this[key]=value; }
    scrollIntoView() {}
  }
  for (const id of ids) elements[id]=new Element(id);
  const tabs=["diagnostic","repair","limits"].map(name => {const el=new Element("tab-"+name);el.dataset.page=name;return el;});
  const pages=["diagnostic","repair","limits"].map(name => elements["page-"+name]);
  const document={listeners:{},querySelector(s){ if(!s.startsWith("#")) return null; const id=s.slice(1); if(!elements[id]&&id.startsWith("repair-answer-")) elements[id]=new Element(id); return elements[id]||null; },querySelectorAll(s){return s===".tab"?tabs:s===".page"?pages:[];},addEventListener(name,fn){this.listeners[name]=fn;}};
  const sample={schema_version:1,platform:platform==="android"?"Android":"iOS",device_type:platform==="android"?"android":"iphone",metrics:[{label:"Modèle",value:"<test>",source:"Système"},{label:"Capacité maximale",value:null,unit:"%",source:"Non communiquée"}]};
  const sent=[];
  const window={scrollTo(){}};
  const context=vm.createContext({window,document,Event:class{constructor(type){this.type=type;}},console,Set});
  if(platform==="android") window.AtlasNative={snapshot(){return JSON.stringify(sample);},shareReport(text){sent.push(text);}};
  else window.webkit={messageHandlers:{atlas:{postMessage(body){if(body.action==="snapshot")window.deviceAtlasReceive(sample);else if(body.action==="share")sent.push(body.report);}}}};
  for(const file of ["app.js","repair_catalog.js","repair.js"]) vm.runInContext(fs.readFileSync("mobile/shared/"+file,"utf8"),context,{filename:file});
  document.listeners.DOMContentLoaded();
  elements.scan.events.click();
  if(!elements.metrics.innerHTML.includes("&lt;test&gt;")||!elements.metrics.innerHTML.includes("Non disponible")) throw Error(platform+": rendering or escaping failed");
  if(elements["repair-device"].value!==sample.device_type) throw Error(platform+": automatic device filter failed");
  elements["share-report"].events.click();
  if(sent.length!==1||JSON.parse(sent[0]).platform!==sample.platform) throw Error(platform+": native share action failed");
  elements["repair-search"].value="mon écran en 4 morceaux";elements["repair-search"].events.input();
  if(!elements["repair-list"].innerHTML.includes("screen_shattered")) throw Error(platform+": mobile repair lookup failed");
  tabs[1].events.click();if(!elements["page-repair"].classList.values.has("active"))throw Error(platform+": mobile navigation failed");
}
run("android");run("ios");
console.log("Mobile UI: native bridges, escaped data, unavailable values, sharing, filters and repair search passed (DOM simulated).");
