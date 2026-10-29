const fs=require('fs'), vm=require('vm'), assert=require('assert');
class TextNode { constructor(value) { this.nodeType=3;this.nodeValue=value;this.children=[]; } }
class Element {
  constructor(id, text) { this.nodeType=1;this.id=id;this.children=text===undefined?[]:[new TextNode(text)];this.attrs={};this.events={};this.value=''; }
  hasAttribute(k){return Object.hasOwn(this.attrs,k);} getAttribute(k){return this.attrs[k];} setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(k,fn){this.events[k]=fn;}
}
const select=new Element('language-select');select.attrs['aria-label']='Langue';
const scan=new Element('scan','Analyser mon appareil');
const button=new Element('button','Traiter les menaces actives');
const raw=new Element('device','Device model 42');
const body=new Element('body');body.children=[select,scan,button,raw];
const events={}; let observerCallback, saved;
const document={body,documentElement:{lang:'fr'},getElementById(id){return id==='language-select'?select:null;},addEventListener(k,fn){events[k]=fn;},createTreeWalker(root){const nodes=[];function walk(n){for(const c of n.children||[]){nodes.push(c);walk(c);}}walk(root);let i=-1;return {nextNode(){this.currentNode=nodes[++i];return !!this.currentNode;},currentNode:null};}};
const window={AtlasNative:{getLanguage(){return 'en';},setLanguage(value){saved=value;}}};
class MutationObserver {constructor(cb){observerCallback=cb;}observe(){}}
const context=vm.createContext({window,document,MutationObserver,NodeFilter:{SHOW_ELEMENT:1,SHOW_TEXT:4},localStorage:{getItem(){return null;},setItem(){}},console});
vm.runInContext(fs.readFileSync('frontend/i18n.js','utf8'),context);
events.DOMContentLoaded();
assert.equal(document.documentElement.lang,'en');assert.equal(scan.children[0].nodeValue,'Scan my device');assert.equal(button.children[0].nodeValue,'Treat active threats');assert.equal(select.attrs['aria-label'],'Language');assert.equal(raw.children[0].nodeValue,'Device model 42');
select.value='fr';select.events.change({target:select});assert.equal(saved,'fr');assert.equal(scan.children[0].nodeValue,'Analyser mon appareil');
select.value='en';select.events.change({target:select});assert.equal(saved,'en');
const dynamic=new TextNode('Commande Defender en cours; acceptez la demande administrateur Windows si elle apparaît.');
observerCallback([{type:'childList',addedNodes:[dynamic]}]);assert.match(dynamic.nodeValue,/administrator prompt/);
dynamic.nodeValue='Action annulée par l’utilisateur.';observerCallback([{type:'characterData',target:dynamic}]);assert.equal(dynamic.nodeValue,'Action annulée par l’utilisateur.','unrecognized text must not be guessed');
assert.equal(fs.readFileSync('frontend/i18n.js','utf8'),fs.readFileSync('mobile/shared/i18n.js','utf8'),'mobile dictionary must match desktop');
console.log('Languages UI: native preference, switching, dynamic messages and untouched unknown data passed.');
