"use strict";
// Entire catalogue is bundled; searching and filtering never call an AI service.
const repairCatalog = window.DEVICEATLAS_REPAIR_CATALOG;
let repairPage = 0, repairMatches = [], repairSelected = null;
const repairPageSize = 12;
const repairStopWords = new Set(["mon","ma","mes","le","la","les","un","une","est","de","des","du","en","qui","sur","et","je","il","ne","pas"]);
const repairSynonyms = {"virus":["virus","malware","menace","logiciel indesirable"],"malware":["virus","malware","menace"],
  "desinstaller":["desinstall","supprim","retir","traitement","traiter"],"enlever":["enlever","retir","supprim","traiter"],
  "recharger":["recharg","charg"],"chargeur":["chargeur","adaptateur"],"casse":["cass","brise","fissur","eclat"]};

function repairNormalize(value) {
  return String(value || "").toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g," ").replace(/\bwi\s+fi\b/g,"wifi").trim();
}
function repairWords(value) { return repairNormalize(value).split(/\s+/).filter(w=>w && !repairStopWords.has(w)); }
function repairHaystack(item) { return repairNormalize([item.title,item.category,item.assessment,item.keywords,item.escalation,...item.checks,...item.actions].join(" ")); }
function repairTextList(items) { return items.map(x=>`<li>${escapeHtml(x)}</li>`).join(""); }

function repairFind() {
  const device=$("#repair-device").value, category=$("#repair-category").value;
  const terms=repairWords($("#repair-search").value);
  repairMatches=repairCatalog.cases.filter(item=>(device==="all"||item.devices.includes(device)) &&
    (category==="all"||item.category===category) && terms.every(word=>(repairSynonyms[word]||[word]).some(variant=>repairHaystack(item).includes(variant))));
  repairPage=0; repairSelected=null;
  $("#repair-detail").classList.add("hidden"); $("#repair-results-view").classList.remove("hidden");
  repairRenderList();
}
function repairRenderList() {
  const total=repairMatches.length, start=repairPage*repairPageSize;
  const current=repairMatches.slice(start,start+repairPageSize);
  $("#repair-count").textContent=`${total} résultat${total===1?"":"s"}`;
  $("#repair-list").innerHTML=current.length?current.map(item=>`<button class="repair-result-card" type="button" data-repair-id="${escapeHtml(item.id)}"><span class="repair-result-meta">${escapeHtml(item.category)}${item.severity!=="normal"?" · À TRAITER AVEC PRUDENCE":""}</span><strong>${escapeHtml(item.title)}</strong><span class="repair-result-arrow">↗</span></button>`).join(""):'<div class="panel history-empty">Aucun résultat. Essayez un autre mot ou choisissez « Tous les appareils ».</div>';
  $("#repair-page").textContent=total?`${start+1}–${Math.min(start+repairPageSize,total)} sur ${total}`:"0 résultat";
  $("#repair-prev").disabled=repairPage===0;
  $("#repair-next").disabled=start+repairPageSize>=total;
}
function repairShow(item) {
  repairSelected=item;
  const severity={normal:"À examiner",important:"Attention",stop:"Arrêter l'utilisation si le danger est présent"}[item.severity];
  const questions=item.branches.map((q,i)=>`<div class="repair-question"><h3>${escapeHtml(q.question)}</h3><div class="button-row">${q.answers.map((a,j)=>`<button class="button secondary" type="button" data-branch="${i}" data-answer="${j}">${escapeHtml(a.label)}</button>`).join("")}</div><p class="repair-answer" id="repair-answer-${i}" aria-live="polite"></p></div>`).join("");
  const references=repairCatalog.sources[item.source] || [];
  const sources=references.length?`<div class="repair-block"><h3>Références de fabricants</h3><p class="muted">Ces sources concernent les modèles ou services qu'elles indiquent; vérifiez le guide de votre appareil.</p><ul>${references.map(x=>`<li><a href="${escapeHtml(x.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(x.label)} ↗</a></li>`).join("")}</ul></div>`:"";
  $("#repair-detail").innerHTML=`<button class="link-button" type="button" data-repair-back>← Retour aux résultats</button><div class="repair-detail-title"><p class="micro">${escapeHtml(item.category.toUpperCase())}</p><h2>${escapeHtml(item.title)}</h2><span class="repair-severity ${escapeHtml(item.severity)}">${escapeHtml(severity)}</span></div><div class="repair-assessment"><strong>Ce que l'on peut dire</strong><p>${escapeHtml(item.assessment)}</p></div>${questions}<div class="repair-block"><h3>À vérifier</h3><ol>${repairTextList(item.checks)}</ol></div><div class="repair-block"><h3>Solutions et prochaines étapes</h3><ol>${repairTextList(item.actions)}</ol></div><div class="repair-caution"><strong>Quand demander de l'aide</strong><p>${escapeHtml(item.escalation)}</p></div>${sources}<p class="repair-disclaimer">Les étapes sont des pistes générales. La pièce, la procédure et le coût dépendent du modèle et d'une inspection.</p>`;
  $("#repair-results-view").classList.add("hidden"); $("#repair-detail").classList.remove("hidden");
  $("#repair-detail").scrollIntoView({behavior:"smooth",block:"start"});
}

if (repairCatalog && Array.isArray(repairCatalog.cases)) {
  $("#repair-device").innerHTML += repairCatalog.devices.map(d=>`<option value="${escapeHtml(d.id)}">${escapeHtml(d.label)}</option>`).join("");
  const categories=[...new Set(repairCatalog.cases.map(x=>x.category))].sort((a,b)=>a.localeCompare(b,"fr"));
  $("#repair-category").innerHTML += categories.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  $("#repair-total").textContent=`${repairCatalog.cases.length} FICHES · HORS LIGNE`;
  $("#repair-device").addEventListener("change",repairFind);
  $("#repair-category").addEventListener("change",repairFind);
  $("#repair-search").addEventListener("input",repairFind);
  $("#repair-prev").addEventListener("click",()=>{if(repairPage>0){repairPage--;repairRenderList();}});
  $("#repair-next").addEventListener("click",()=>{if((repairPage+1)*repairPageSize<repairMatches.length){repairPage++;repairRenderList();}});
  $("#repair-list").addEventListener("click",event=>{const btn=event.target.closest("[data-repair-id]");if(!btn)return;const item=repairCatalog.cases.find(x=>x.id===btn.dataset.repairId);if(item)repairShow(item);});
  $("#repair-detail").addEventListener("click",event=>{
    if(event.target.closest("[data-repair-back]")) {$("#repair-detail").classList.add("hidden");$("#repair-results-view").classList.remove("hidden");return;}
    const btn=event.target.closest("[data-branch][data-answer]");if(!btn||!repairSelected)return;
    const qi=Number(btn.dataset.branch), ai=Number(btn.dataset.answer), answer=repairSelected.branches[qi]?.answers[ai];
    const result=document.querySelector(`#repair-answer-${qi}`);if(result&&answer)result.textContent=answer.detail;
  });
  repairFind();
} else {
  $("#repair-total").textContent="INDISPONIBLE";
  $("#repair-list").textContent="Le catalogue de réparation est introuvable. Vérifiez les fichiers de l'application.";
}
