"use strict";
function confirmLocalized(message) { return window.confirm(window.AtlasI18n?.t(message) || message); }
const fragmentToken = new URLSearchParams(window.location.hash.slice(1)).get("token");
let token = "";
try {
  if (fragmentToken && /^[a-f0-9]{64}$/.test(fragmentToken)) {
    token = fragmentToken;
    window.sessionStorage.setItem("deviceatlas_token", token);
    window.history.replaceState(null, "", "/");
  } else token = window.sessionStorage.getItem("deviceatlas_token") || "";
} catch (_) { token = fragmentToken || ""; }
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let currentReport = null, pollTimer = null, lastHistory = [], securityPollTimer = null, hardwareRunning = false;
let securityState = {platform:"",administrator:false,job:"idle",loaded:false};
let liveSecurity = null, securityReportPromise = null, securityActionRequested = false;
const labels = {overview:"VUE D'ENSEMBLE", components:"COMPOSANTS", security:"SÉCURITÉ ET VIRUS", history:"HISTORIQUE", repair:"AIDE À LA RÉPARATION", privacy:"CONFIDENTIALITÉ"};

async function api(path, method="GET", payload=null) {
  const options = {method, headers:{"X-DeviceAtlas-Token":token}};
  if (method !== "GET") { options.headers["Content-Type"] = "application/json"; options.body = JSON.stringify(payload || {}); }
  const res = await fetch(path, options);
  let body = {};
  try { body = await res.json(); } catch (_) { /* keep generic error */ }
  if (!res.ok) throw new Error(body.error || "La connexion locale a échoué.");
  return body;
}
function toast(text) { const el = $("#toast"); el.textContent=text; el.classList.remove("hidden"); window.setTimeout(()=>el.classList.add("hidden"),3200); }
function showError(text) { const el=$("#error"); el.textContent=text; el.classList.remove("hidden"); }
function go(page) {
  if (!labels[page]) return;
  $$(".page").forEach(el => el.classList.toggle("active", el.id === `page-${page}`));
  $$(".nav-item").forEach(el => {const active=el.dataset.page===page;el.classList.toggle("active",active); if(active) el.setAttribute("aria-current","page"); else el.removeAttribute("aria-current");});
  $("#crumb").textContent=labels[page]; window.scrollTo({top:0,behavior:"smooth"});
  if (page === "history") refreshHistory();
  if (page === "security" && !liveSecurity && !securityReportPromise) refreshSecurityReport();
}
$$('[data-page]').forEach(el=>el.addEventListener("click",()=>go(el.dataset.page)));
$$('[data-go]').forEach(el=>el.addEventListener("click",()=>go(el.dataset.go)));

function formatMetric(m) {
  const v=m.value;
  if (v === null || v === undefined || v === "") return "Non disponible";
  if (["definition_time","fullscan_start","fullscan_end","os_install_date"].includes(m.key) || m.key.endsWith("_ReleaseDate")) return dateString(v);
  if (typeof v === "boolean") {
    if (m.key.startsWith("smart_alert_")) return v ? "Signalée" : "Non signalée";
    if (m.key.startsWith("smart_passed_")) return v ? "Favorable" : "Échec signalé";
    return v ? "Oui" : "Non";
  }
  if (m.unit === "bytes" && typeof v === "number") {
    let size=v, idx=0; const units=["o","Kio","Mio","Gio","Tio"];
    while(size>=1024 && idx<units.length-1) {size/=1024;idx++;}
    return `${new Intl.NumberFormat("fr-FR", {maximumFractionDigits:1}).format(size)} ${units[idx]}`;
  }
  if (typeof v === "number") return `${new Intl.NumberFormat("fr-FR", {maximumFractionDigits:1}).format(v)}${m.unit ? " " + m.unit : ""}`;
  return `${v}${m.unit ? " " + m.unit : ""}`;
}
function getMetric(report, section, key) { return report?.sections.find(s=>s.key===section)?.metrics.find(m=>m.key===key); }
function nice(report, section, key, fallback="Non disponible") { const m=getMetric(report,section,key); return m && m.value !== null && m.value !== undefined && m.value !== "" ? formatMetric(m) : fallback; }
function dateString(date) { try {const match=typeof date==="string" && date.match(/\/Date\((-?\d+)/);return new Intl.DateTimeFormat("fr-CA",{dateStyle:"medium",timeStyle:"short"}).format(new Date(match?Number(match[1]):date));} catch (_) {return "Date non communiquée";} }

function renderReport(report) {
  currentReport=report;
  const model=nice(report,"system","model", "Appareil analysé");
  $("#device-model").textContent=model;
  $("#device-os").textContent=nice(report,"system","os");
  $("#device-cpu").textContent=nice(report,"cpu","model");
  $("#device-memory").textContent=nice(report,"memory","total_bytes");
  $("#device-date").textContent=dateString(report.scanned_at);
  $("#battery-projection").textContent=report.battery_projection?.message || "Projection de batterie indisponible dans ce rapport.";
  $("#battery-projection-detail").textContent=report.battery_projection?.limitations || "";
  const confidence=report.battery_projection?.confidence || {level:"unavailable",label:"Fiabilité indisponible",reason:"Aucune projection exploitable."};
  const confidenceLevel=["unavailable","observed","low","moderate"].includes(confidence.level)?confidence.level:"unavailable";
  $("#battery-confidence").className=`confidence-badge confidence-${confidenceLevel}`;
  $("#battery-confidence").textContent=confidence.label;
  $("#battery-confidence-detail").textContent=confidence.reason || "";
  const life=report.lifetime_review;
  const health=nice(report,"battery","health_pct"), charge=nice(report,"battery","charge_pct"), cycles=nice(report,"battery","cycles");
  const storage=life?.storage?.status==="disponible"?"Indicateurs accessibles : voir les détails de stockage; aucun ne donne une date de panne.":"Données SMART/NVMe exploitables indisponibles.";
  const software=life?.software?.status==="disponible"?`Fin de support déclarée : ${life.software.support_end_date} ; source : ${life.software.source}, vérifiée le ${life.software.verified_at}.`:"Fin de support applicable inconnue.";
  $("#life-overview").innerHTML=`<p><strong>État actuel :</strong> charge ${escapeHtml(charge)} ; capacité maximale ${escapeHtml(health)} ; cycles ${escapeHtml(cycles)}. Relevé du ${escapeHtml(dateString(report.scanned_at))} ; sources détaillées dans Composants.</p><p><strong>Vieillissement observé :</strong> ${escapeHtml(life?.repair || "Aucune conclusion supplémentaire à partir des données manquantes.")}</p><p><strong>Tendance et projection :</strong> ${escapeHtml(report.battery_projection?.message || "Indisponibles.")}</p><p><strong>Température et activité :</strong> CPU ${escapeHtml(nice(report,"cpu","temperature_c"))} ; activité ${escapeHtml(nice(report,"cpu","usage_pct"))}. Mesures ponctuelles, sans calcul d'usure.</p><p><strong>Stockage :</strong> ${escapeHtml(storage)}</p><p><strong>Logiciel :</strong> ${escapeHtml(software)} La fin du support ne constitue pas une fin de vie matérielle.</p><p><strong>Âge et coûts :</strong> inconnus sauf indication manuelle ci-dessous.</p><p><strong>Réparation et entretien :</strong> consultez le répertoire selon le symptôme et sauvegardez vos données si un disque signale une anomalie.</p>`;
  const metrics=report.sections.flatMap(s=>s.metrics);
  $("#measure-count").textContent=metrics.filter(m=>m.value!==null && m.value!==undefined && m.value!=="").length;
  $("#alert-count").textContent=report.findings.length;
  if(report.findings.length) {
    $("#findings").innerHTML=report.findings.map(f=>`<div class="finding ${escapeHtml(f.severity)}"><span class="finding-badge">!</span><div><strong>${escapeHtml(f.title)}</strong><p>${escapeHtml(f.detail)}</p></div></div>`).join("");
  } else {
    $("#findings").innerHTML='<div class="empty-inline"><span>◇</span><div><strong>Aucune alerte dans les données accessibles.</strong><p>Cela ne garantit pas l’absence de problème : plusieurs aspects ne sont pas évalués.</p></div></div>';
  }
  $("#component-list").innerHTML=report.sections.map(s=>{
    const statuses={non_evalue:"Non évalué",surveiller:"À surveiller",critique:"Attention"};
    let list=s.metrics.map(m=>`<div class="metric"><div><div class="metric-name">${escapeHtml(m.label)}</div><div class="metric-source">${escapeHtml(m.origin)} · ${escapeHtml(m.source)}${m.note ? " · "+escapeHtml(m.note) : ""}</div></div><div class="metric-value ${m.value===null||m.value===undefined ? "missing":""}">${escapeHtml(formatMetric(m))}</div></div>`).join("");
    let notes=s.notes.length ? `<ul class="notes">${s.notes.map(n=>`<li>${escapeHtml(n)}</li>`).join("")}</ul>` : "";
    return `<article class="panel component"><div class="panel-heading"><h2>${escapeHtml(s.title)}</h2><span class="component-status ${escapeHtml(s.status)}">${escapeHtml(statuses[s.status] || "Non évalué")}</span></div><p class="component-description">${escapeHtml(s.description)}</p>${list}${notes}</article>`;
  }).join("");
  $("#export-json").disabled=false; $("#export-pdf").disabled=false;
  renderSecurity(liveSecurity || report.security);
  renderPrint(report);
}
function renderSecurity(data) {
  if(!data) {$("#security-report").innerHTML='<div class="panel history-empty">Ce rapport ne contient pas de données antivirus. Actualisez le rapport.</div>';applySecurityControls();return;}
  const p=data.protection||{}, policy=data.policy||{};
  const yesno=v=>v===true?"Oui":v===false?"Non":"Non disponible";
  let summary=`<article class="panel security-card"><p class="micro">ÉTAT DÉCLARÉ · ${escapeHtml(dateString(data.collected_at))}</p><h2>Microsoft Defender</h2><div class="security-detail"><span>Antivirus Defender actif</span><strong>${escapeHtml(yesno(p.antivirus_enabled))}</strong></div><div class="security-detail"><span>Protection en temps réel</span><strong>${escapeHtml(yesno(p.realtime_enabled))}</strong></div><div class="security-detail"><span>Mode</span><strong>${escapeHtml(p.mode||"Non disponible")}</strong></div><div class="security-detail"><span>Signatures</span><strong>${escapeHtml(p.signature_version||"Non disponible")}</strong></div><div class="security-detail"><span>Dernière fin d'analyse complète déclarée</span><strong>${escapeHtml(p.full_scan_end?dateString(p.full_scan_end):"Non disponible")}</strong></div><div class="security-detail"><span>Exclusions de chemins / extensions</span><strong>${escapeHtml(policy.excluded_paths_count ?? "?")} / ${escapeHtml(policy.excluded_extensions_count ?? "?")}</strong></div><div class="security-detail"><span>Analyse des archives désactivée</span><strong>${escapeHtml(yesno(policy.archive_scanning_disabled))}</strong></div><div class="security-detail"><span>Analyse des supports amovibles désactivée</span><strong>${escapeHtml(yesno(policy.removable_scanning_disabled))}</strong></div><div class="security-detail"><span>Analyse des fichiers réseau désactivée</span><strong>${escapeHtml(yesno(policy.network_scanning_disabled))}</strong></div><div class="security-detail"><span>Analyse des lecteurs réseau connectés désactivée</span><strong>${escapeHtml(yesno(policy.mapped_drive_scanning_disabled))}</strong></div></article>`;
  let threats=data.threats_available ? (data.threats.length ? data.threats.map(t=>`<div class="security-record"><strong>${escapeHtml(t.name)}</strong><p>${t.active===true?"Active":t.active===false?"Non active":"État inconnu"} · Gravité : ${escapeHtml(t.severity)} · ID ${escapeHtml(t.threat_id ?? "non communiqué")} · Ressources : ${escapeHtml(t.resource_count ?? "Non disponible")}</p></div>`).join("") : '<p class="muted">Aucune menace déclarée dans la liste Defender. Cela ne garantit pas l’absence de menace.</p>') : '<p class="muted">Liste des menaces indisponible.</p>';
  let detections=data.detections_available ? (data.detections.length ? data.detections.map(d=>`<div class="security-record"><strong>Détection ${escapeHtml(d.threat_id ?? "sans identifiant")}</strong><p>${escapeHtml(d.status)} · Action réussie : ${escapeHtml(yesno(d.action_success))} · Détectée : ${escapeHtml(d.detected_at?dateString(d.detected_at):"date non communiquée")} · Ressources : ${escapeHtml(d.resource_count ?? "Non disponible")}</p></div>`).join("") : '<p class="muted">Aucune détection dans l’historique accessible.</p>') : '<p class="muted">Historique des détections indisponible.</p>';
  $("#security-report").innerHTML=summary+`<article class="panel security-card"><p class="micro">MENACES CONNUES</p><h2>État des menaces</h2>${threats}<p class="muted">Une menace historique ou en quarantaine ne signifie pas qu’elle est active. Les chemins sont masqués; consultez Sécurité Windows pour les détails.</p></article><article class="panel security-card"><p class="micro">HISTORIQUE DEFENDER</p><h2>Détections enregistrées</h2>${detections}<p class="muted">La lecture de l’historique ne constitue pas une nouvelle analyse antivirus.</p>${data.notes.length?`<ul class="notes">${data.notes.map(n=>`<li>${escapeHtml(n)}</li>`).join("")}</ul>`:""}</article>`;
  applySecurityControls();
}
function renderPrint(report) {
  const sections=report.sections.map(s=>`<section><h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.description)}</p><table><thead><tr><th>Donnée</th><th>Valeur</th><th>Nature et source</th></tr></thead><tbody>${s.metrics.map(m=>`<tr><td>${escapeHtml(m.label)}</td><td>${escapeHtml(formatMetric(m))}</td><td>${escapeHtml(m.origin)} · ${escapeHtml(m.source)}${m.note ? " · "+escapeHtml(m.note) : ""}</td></tr>`).join("")}</tbody></table>${s.notes.length ? `<ul>${s.notes.map(n=>`<li>${escapeHtml(n)}</li>`).join("")}</ul>` : ""}</section>`).join("");
  const sec=report.security;
  const security=sec?`<section><h2>Microsoft Defender — menaces connues</h2><p>Lecture du ${escapeHtml(dateString(sec.collected_at))}. L'historique peut contenir des menaces déjà traitées.</p><p>Action antivirus au moment du rapport : ${escapeHtml(sec.antivirus_action?.message || 'Non disponible')}</p>${sec.threats_available ? (sec.threats.length ? `<table><tr><th>Menace</th><th>État</th><th>Gravité</th><th>ID</th></tr>${sec.threats.map(t=>`<tr><td>${escapeHtml(t.name)}</td><td>${t.active===true?"Active":t.active===false?"Non active":"Inconnu"}</td><td>${escapeHtml(t.severity)}</td><td>${escapeHtml(t.threat_id ?? "—")}</td></tr>`).join("")}</table>` : "<p>Aucune menace déclarée dans la liste accessible.</p>") : "<p>Liste des menaces indisponible.</p>"}<h2>Historique des détections</h2>${sec.detections_available ? (sec.detections.length ? `<table><tr><th>ID</th><th>État</th><th>Détection</th><th>Action réussie</th></tr>${sec.detections.map(d=>`<tr><td>${escapeHtml(d.threat_id ?? "—")}</td><td>${escapeHtml(d.status)}</td><td>${escapeHtml(d.detected_at?dateString(d.detected_at):"Inconnue")}</td><td>${d.action_success===true?"Oui":d.action_success===false?"Non":"Inconnue"}</td></tr>`).join("")}</table>` : "<p>Aucune détection déclarée dans l'historique accessible.</p>") : "<p>Historique indisponible.</p>"}<ul>${sec.notes.map(n=>`<li>${escapeHtml(n)}</li>`).join("")}</ul></section>`:"";
  const projection=report.battery_projection ? `<h2>Projection indicative de batterie</h2><p>${escapeHtml(report.battery_projection.message)} ${escapeHtml(report.battery_projection.confidence?.label || "Fiabilité indisponible")} — ${escapeHtml(report.battery_projection.confidence?.reason || "")} ${escapeHtml(report.battery_projection.limitations)}</p>` : "";
  const assumptions=report.user_assumptions ? `<h2>Hypothèses fournies par l'utilisateur</h2><p>${escapeHtml(report.user_assumptions_text || "Données manuelles, sans prédiction de panne.")}</p>` : "";
  const sw=report.lifetime_review?.software;const software=sw?`<h2>Support logiciel</h2><p>${escapeHtml(sw.support_end_date || "Date inconnue")} · Source : ${escapeHtml(sw.source)}${sw.verified_at ? " · Vérifiée le "+escapeHtml(sw.verified_at) : ""}. La fin du support ne constitue pas une fin de vie matérielle.</p>`:"";
  $("#print-report").innerHTML=`<h1>DeviceAtlas — Rapport de diagnostic</h1><p>${escapeHtml(dateString(report.scanned_at))} · Version ${escapeHtml(report.app_version)}</p><h2>Points à examiner</h2>${report.findings.length ? `<ul>${report.findings.map(f=>`<li><strong>${escapeHtml(f.title)}</strong> — ${escapeHtml(f.detail)}</li>`).join("")}</ul>` : "<p>Aucune alerte dans les données accessibles. Certaines fonctions ne sont pas évaluées.</p>"}<h2>Durée de vie</h2><p>${escapeHtml(report.lifetime.message)} ${escapeHtml(report.lifetime.reason)}</p><p>${escapeHtml(window.AtlasLifetime?.warning || "Aucune date de panne ne peut être garantie.")}</p>${projection}${software}${assumptions}${sections}${security}<h2>Limites</h2><ul>${report.limitations.map(l=>`<li>${escapeHtml(l)}</li>`).join("")}</ul><p class="report-note">Rapport local, sans garantie d'absence de panne.</p>`;
}

async function updateState() {
  try {
    const state=await api("/api/state");
    const running=state.status==="running";
    hardwareRunning=running;
    $("#scan-btn").disabled=running || !securityState.loaded;
    $("#scan-progress").classList.toggle("hidden",state.status==="idle");
    $("#progress-title").textContent=running?"Lecture de votre appareil":state.status==="complete"?"Lecture de l'appareil terminée":"Lecture interrompue";
    $("#progress-value").textContent=`${state.progress} %`;
    $("#progress-bar").value=Math.min(100,Math.max(0,state.progress));
    const last=state.logs.at(-1);
    $("#progress-current").textContent=last?.message || "Initialisation…";
    $("#simple-log").textContent=last ? last.message : "Les opérations réellement exécutées apparaîtront pendant l'analyse.";
    $("#expert-log").innerHTML=state.logs.map(l=>`<div><time>[${escapeHtml(l.time)}]</time> ${escapeHtml(l.message)}</div>`).join("");
    if(state.status==="complete" && state.report) renderReport(state.report);
    if(state.status==="error") showError("L'analyse n'a pas pu être terminée. Réessayez ou consultez les instructions.");
    if(running) pollTimer=window.setTimeout(updateState,400); else {pollTimer=null; if(state.status==="complete") refreshHistory();}
  } catch(e) {$("#scan-btn").disabled=false; showError(e.message); pollTimer=null;}
}
$("#scan-btn").addEventListener("click", async()=>{
  const extended=$("#include-deep-scan").checked;
  if(extended && !confirmLocalized("Diagnostic approfondi : confirmez que vous êtes autorisé à examiner cet appareil. DeviceAtlas lit les erreurs de périphériques et l'état des disques accessibles. Cette lecture ne contourne ni ne désactive les protections et ne remplace pas un antivirus. Continuer ?")) return;
  try { $("#error").classList.add("hidden"); $("#scan-btn").disabled=true; await api("/api/scan","POST",{extended,consent:extended}); if(!pollTimer) updateState(); if(securityState.administrator && securityState.platform==="Windows" && $("#include-fullscan").checked) await beginSecurityAction("fullscan"); }
  catch(e) {$("#scan-btn").disabled=false;showError(e.message);}
});
$("#expert-toggle").addEventListener("change",e=>{$("#expert-log").classList.toggle("hidden",!e.target.checked);$("#simple-log").classList.toggle("hidden",e.target.checked);});

function applySecurityControls() {
  const windows=securityState.loaded && securityState.platform==="Windows";
  const available=windows && securityState.administrator;
  const busy=["confirming","running"].includes(securityState.job);
  $("#admin-scan-option").classList.toggle("hidden",!available);
  $("#deep-scan-option").classList.toggle("hidden",securityState.platform!=="Windows");
  $("#security-admin-status").textContent=!securityState.loaded?"Vérification du mode d'exécution…":!windows?"Module Defender disponible sur Windows uniquement":available?"Mode administrateur actif":"Mode standard — Windows demandera l'autorisation pour traiter les menaces";
  $("#start-fullscan").disabled=!available||busy;
  // A report can be stale or unreadable without elevation. The confirmed
  // command lets Defender decide which of its active threats to treat.
  $("#remediate-threats").disabled=!windows||busy;
}
async function refreshSecurityReport() {
  if(securityReportPromise) await securityReportPromise.catch(()=>{});
  $("#security-report-status").textContent="Actualisation des données Defender…";
  const pending=api("/api/security/report"); securityReportPromise=pending;
  try {
    liveSecurity=await pending;
    renderSecurity(liveSecurity);
    $("#security-report-status").textContent="Données Defender actualisées. Les détections passées et les menaces actives sont distinctes.";
  } catch(e) {
    $("#security-report-status").textContent="Impossible d'actualiser les données Defender : "+e.message;
  } finally { if(securityReportPromise===pending) securityReportPromise=null; }
}
async function refreshSecurityState() {
  try {
    securityState=await api("/api/security/state"); securityState.loaded=true;
    $("#scan-btn").disabled=hardwareRunning;
    $("#security-job").textContent=securityState.message;
    applySecurityControls();
    if(["confirming","running"].includes(securityState.job)) securityPollTimer=window.setTimeout(refreshSecurityState,1500);
    else {
      securityPollTimer=null;
      if(securityActionRequested && securityState.job!=="idle") {securityActionRequested=false; refreshSecurityReport();}
    }
  } catch(e){securityPollTimer=null;securityState.loaded=true;$("#scan-btn").disabled=hardwareRunning;$("#security-job").textContent="État antivirus indisponible : "+e.message;}
}
async function beginSecurityAction(kind) {
  try {await api("/api/security/start","POST",{kind,language:window.AtlasI18n?.language() || "fr"});securityActionRequested=true;toast("Confirmez l'action dans la fenêtre Windows.");if(!securityPollTimer)await refreshSecurityState();}
  catch(e){toast(e.message);}
}
$("#start-fullscan").addEventListener("click",()=>beginSecurityAction("fullscan"));
$("#remediate-threats").addEventListener("click",()=>beginSecurityAction("remediate"));
$("#refresh-security").addEventListener("click",refreshSecurityReport);

async function refreshHistory() {
  try {
    const data=await api("/api/history"); lastHistory=data.reports;
    $("#history-toggle").checked=data.enabled; $("#history-status").textContent=data.enabled?"Activé":"Désactivé";
    if (!lastHistory.length) {$("#history-list").innerHTML='<div class="panel history-empty">Aucune analyse enregistrée. Activez l’historique pour conserver les prochaines analyses.</div>';return;}
    const period=lastHistory.find(r=>r.battery_tracking_period)?.battery_tracking_period;
    const battery=lastHistory.filter(r=>period && r.battery_tracking_period===period).slice().reverse().map(r=>({date:dateString(r.scanned_at),v:getMetric(r,"battery","health_pct")?.value})).filter(x=>typeof x.v==="number");
    const chart=battery.length>=2?`<div class="panel history-item"><div><h3>Capacité de batterie déclarée</h3><p>Valeurs relevées, de la plus ancienne à la plus récente.</p></div><div class="mini-bars" aria-label="Historique de capacité de batterie">${battery.slice(-20).map(x=>`<div class="mini-bar" data-level="${Math.max(0,Math.min(12,Math.round(x.v/10)))}" title="${escapeHtml(x.date)} : ${escapeHtml(x.v)} %"></div>`).join("")}</div></div>`:"";
    $("#history-list").innerHTML=chart+lastHistory.map((r,i)=>`<div class="panel history-item"><div><h3>${escapeHtml(dateString(r.scanned_at))}</h3><p>${escapeHtml(nice(r,"system","model","Appareil"))} · ${r.findings.length} point(s) à examiner · Capacité batterie : ${escapeHtml(nice(r,"battery","health_pct"))}</p></div><button class="link-button load-report" data-index="${i}">Voir l'analyse ↗</button></div>`).join("");
    $$(".load-report").forEach(b=>b.addEventListener("click",()=>{renderReport(lastHistory[Number(b.dataset.index)]);go("components");}));
  } catch(e) {toast("Historique indisponible : "+e.message);}
}
$("#history-toggle").addEventListener("change",async e=>{const desired=e.target.checked;try {await api("/api/history/settings","POST",{enabled:desired});await refreshHistory();toast(desired?"Historique local activé pour les prochaines analyses.":"Enregistrement local désactivé.");}catch(err){e.target.checked=!desired;toast(err.message);}});
$("#battery-replaced").addEventListener("click",async()=>{if(!confirmLocalized("Commencer une nouvelle période de batterie ? Les anciens rapports seront conservés."))return;try{await api("/api/history/battery-replaced","POST",{confirm:true});if(currentReport){currentReport.battery_projection={status:"indisponible",message:"Nouvelle période de batterie déclarée : lancez une analyse puis réunissez des relevés comparables.",limitations:"Les anciens rapports sont conservés."};currentReport.battery_continuity_confirmed=false;if(currentReport.lifetime_review?.battery)currentReport.lifetime_review.battery.projection=currentReport.battery_projection;renderReport(currentReport);}toast("Nouvelle période créée. Relancez une analyse.");}catch(e){toast(e.message);}});
$("#battery-confirm").addEventListener("click",async()=>{if(!confirmLocalized("Confirmez-vous que tous les relevés de cette période concernent la même batterie ?"))return;try{await api("/api/history/battery-continuity","POST",{confirm:true});toast("Continuité déclarée. Relancez une analyse pour évaluer la tendance.");}catch(e){toast(e.message);}});
$("#clear-history").addEventListener("click",async()=>{if(!confirmLocalized("Effacer toutes les analyses enregistrées localement ? Cette action est définitive."))return;try{await api("/api/history/clear","POST",{confirm:true});await refreshHistory();toast("Historique effacé.");}catch(e){toast(e.message);}});
$("#export-json").addEventListener("click",()=>{if(!currentReport)return;const url=URL.createObjectURL(new Blob([JSON.stringify(currentReport,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="deviceatlas-rapport.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$("#export-pdf").addEventListener("click",()=>{if(currentReport)window.print();});
if(window.AtlasLifetime) window.AtlasLifetime.onChange(value=>{if(!currentReport)return;if(value){currentReport.user_assumptions=value;currentReport.user_assumptions_text=$("#life-user-result").textContent;}else{delete currentReport.user_assumptions;delete currentReport.user_assumptions_text;}renderPrint(currentReport);});
$$('.explain').forEach(b=>b.addEventListener("click",()=>{
  if(!currentReport){$("#explanation").textContent="Lancez une analyse pour voir les mesures réellement disponibles.";return;}
  const t=b.dataset.topic;
  if(t==="battery") {const health=nice(currentReport,"battery","health_pct");const charge=nice(currentReport,"battery","charge_pct");$("#explanation").textContent=`Charge actuelle : ${charge}. Capacité maximale par rapport à la conception : ${health}. La charge indique le niveau actuel; la capacité compare deux valeurs déclarées par le système et ne permet pas de prédire une date de remplacement.`;}
  if(t==="storage") {const s=currentReport.sections.find(x=>x.key==="storage");const alerts=currentReport.findings.some(x=>x.title.includes("SMART"));$("#explanation").textContent=`Espace libre du volume système : ${nice(currentReport,"storage","free_bytes")}. ${alerts?"Une alerte SMART ou NVMe a été signalée : sauvegardez vos données.":"Aucune alerte SMART critique n'a été détectée dans les informations accessibles; cela ne prouve pas que le disque est sain."} ${s?.notes?.[0] || ""}`;}
  if(t==="memory") $("#explanation").textContent=`Mémoire visible : ${nice(currentReport,"memory","total_bytes")}; disponible : ${nice(currentReport,"memory","available_bytes")}. Ces valeurs changent avec les applications et ne constituent pas un test des barrettes.`;
}));

refreshHistory(); updateState(); refreshSecurityState();
