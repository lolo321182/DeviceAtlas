"use strict";
function confirmLocalized(message) { return window.confirm(window.AtlasI18n?.t(message) || message); }
const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let mobileReport = null;
let mobileHistory = [];

function mobileShowPage(name) {
  document.querySelectorAll(".page").forEach(page => page.classList.toggle("active", page.id === `page-${name}`));
  document.querySelectorAll(".tab").forEach(tab => {
    const active = tab.dataset.page === name;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  window.scrollTo({top: 0, behavior: "smooth"});
}
function mobileValue(metric) {
  if (metric.value === null || metric.value === undefined || metric.value === "") return "Non disponible";
  const value = String(metric.value);
  return metric.unit ? `${value} ${metric.unit}` : value;
}
function mobileMetric(metric) {
  const source = metric.source || "Système";
  const note = metric.note ? `<p>${escapeHtml(metric.note)}</p>` : "";
  return `<article class="panel metric"><div><p class="metric-label">${escapeHtml(metric.label || "Donnée")}</p><strong>${escapeHtml(mobileValue(metric))}</strong><small>Source : ${escapeHtml(source)} · Statut : ${metric.value === null || metric.value === undefined ? "indisponible" : "disponible"}</small>${note}</div></article>`;
}
window.deviceAtlasReceive = function (report) {
  if (!report || !Array.isArray(report.metrics)) { $("#diagnostic-status").textContent = "La lecture native n'a pas renvoyé de rapport exploitable."; return; }
  mobileReport = report;
  const get=label=>report.metrics.find(m=>m.label===label);
  const charge=get("Charge actuelle de la batterie"), cycles=get("Cycles de batterie"), temp=get("Température batterie");
  report.lifetime_review={warning:window.AtlasLifetime?.warning || "Aucune date de panne ne peut être garantie.",captured_at:report.captured_at_utc,
    hardware:{status:"indisponible",message:"Estimation de durée de vie indisponible : les données accessibles ne permettent pas de calculer une durée restante fiable."},
    battery:{charge:charge || null,cycles:cycles || null,maximum_capacity:null,projection:{status:"indisponible",confidence:{level:"unavailable",label:"Fiabilité indisponible"},message:"Les capacités comparables ne sont pas fournies par les API utilisées."}},
    storage:{status:"indisponible",message:"Indicateurs SMART/NVMe non accessibles par cette application."},software:{status:"indisponible",support_end_date:null},age:{status:"indisponible",value:null},temperature:temp || null};
  $("#diagnostic-status").textContent = `Lecture locale terminée · ${report.platform || "appareil"} · ${report.captured_at_utc || "date non fournie"}${report.history_warning ? " · " + report.history_warning : ""}`;
  $("#metrics").innerHTML = report.metrics.map(mobileMetric).join("");
  $("#life-overview").innerHTML=`<p><strong>État actuel :</strong> charge ${escapeHtml(charge ? mobileValue(charge) : "Non disponible")} ; cycles ${escapeHtml(cycles ? mobileValue(cycles) : "Non disponibles")} ; capacité maximale non accessible par les API utilisées. Relevé du ${escapeHtml(report.captured_at_utc || "date inconnue")}.</p><p><strong>Vieillissement observé :</strong> aucun taux d'usure ne peut être déduit de la charge seule.</p><p><strong>Tendance et projection :</strong> indisponibles sans mesures comparables de capacité maximale.</p><p><strong>Température :</strong> ${escapeHtml(temp ? mobileValue(temp) : "Non disponible")}. Une valeur ponctuelle ne prouve pas une usure.</p><p><strong>Stockage et logiciel :</strong> état SMART et fin de support applicables inconnus. La fin du support ne signifie pas la fin matérielle.</p><p><strong>Âge et coûts :</strong> inconnus sauf indication manuelle ci-dessous.</p><p><strong>Réparation et entretien :</strong> consultez les réglages système et le répertoire selon les symptômes.</p>`;
  $("#report-actions").classList.remove("hidden");
  if (["iphone", "ipad", "android", "android_tablet"].includes(report.device_type)) {
    $("#repair-device").value = report.device_type;
    $("#repair-device").dispatchEvent(new Event("change"));
  }
  mobileRefreshHistory();
};
window.deviceAtlasHistoryReceive = function (state) {
  if (!state || state.error || !Array.isArray(state.reports)) { $("#mobile-history-status").textContent="Historique local indisponible ou illisible."; return; }
  mobileHistory=state.reports.slice().reverse();
  $("#mobile-history-toggle").checked=state.enabled === true;
  $("#mobile-history-status").textContent=`${state.enabled ? "Activé" : "Désactivé"} · ${state.count} relevé(s) conservé(s), jusqu'à 50 affichés.`;
  $("#mobile-history-list").innerHTML=mobileHistory.map((r,i)=>`<p>${escapeHtml(r.captured_at_utc || "Date inconnue")} · ${escapeHtml(r.platform || "Appareil")} <button type="button" class="button secondary mobile-history-open" data-index="${i}">Voir</button></p>`).join("");
};
function mobileRefreshHistory() {
  try {
    if (window.AtlasNative && typeof window.AtlasNative.historyState === "function") window.deviceAtlasHistoryReceive(JSON.parse(window.AtlasNative.historyState()));
    else if (window.webkit?.messageHandlers?.atlas) window.webkit.messageHandlers.atlas.postMessage({action:"history_state"});
  } catch (_) { $("#mobile-history-status").textContent="Historique local indisponible."; }
}
function mobileSnapshot() {
  $("#diagnostic-status").textContent = "Lecture des informations autorisées…";
  try {
    if (window.AtlasNative && typeof window.AtlasNative.snapshot === "function") {
      window.deviceAtlasReceive(JSON.parse(window.AtlasNative.snapshot()));
    } else if (window.webkit?.messageHandlers?.atlas) {
      window.webkit.messageHandlers.atlas.postMessage({action:"snapshot"});
    } else {
      $("#diagnostic-status").textContent = "Les lectures nécessitent l'application Android ou iOS. Le répertoire reste consultable.";
    }
  } catch (_) { $("#diagnostic-status").textContent = "La lecture n'a pas pu être effectuée. Les données manquantes ne sont pas inventées."; }
}
function mobileShare() {
  if (!mobileReport) return;
  const text = JSON.stringify(mobileReport, null, 2);
  try {
    if (window.AtlasNative && typeof window.AtlasNative.shareReport === "function") window.AtlasNative.shareReport(text);
    else if (window.webkit?.messageHandlers?.atlas) window.webkit.messageHandlers.atlas.postMessage({action:"share", report:text});
    else $("#diagnostic-status").textContent = "Le partage nécessite l'application native.";
  } catch (_) { $("#diagnostic-status").textContent = "Le partage n'est pas disponible sur cet appareil."; }
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab").forEach(button => button.addEventListener("click", () => mobileShowPage(button.dataset.page)));
  $("#scan").addEventListener("click", mobileSnapshot);
  $("#share-report").addEventListener("click", mobileShare);
  if(window.AtlasLifetime) window.AtlasLifetime.onChange(value=>{if(!mobileReport)return;if(value){mobileReport.user_assumptions=value;mobileReport.user_assumptions_text=$("#life-user-result").textContent;}else{delete mobileReport.user_assumptions;delete mobileReport.user_assumptions_text;}});
  $("#mobile-history-toggle").addEventListener("change",event=>{try{const enabled=event.target.checked;if(window.AtlasNative && typeof window.AtlasNative.setHistoryEnabled === "function")window.deviceAtlasHistoryReceive(JSON.parse(window.AtlasNative.setHistoryEnabled(enabled)));else if(window.webkit?.messageHandlers?.atlas)window.webkit.messageHandlers.atlas.postMessage({action:"history_enable",enabled});else throw Error();}catch(_){event.target.checked=!event.target.checked;$("#mobile-history-status").textContent="Activation indisponible.";}});
  $("#mobile-history-clear").addEventListener("click",()=>{if(!confirmLocalized("Effacer définitivement tous les relevés enregistrés sur cet appareil ?"))return;try{if(window.AtlasNative && typeof window.AtlasNative.clearHistory === "function")window.deviceAtlasHistoryReceive(JSON.parse(window.AtlasNative.clearHistory()));else if(window.webkit?.messageHandlers?.atlas)window.webkit.messageHandlers.atlas.postMessage({action:"history_clear"});}catch(_){$("#mobile-history-status").textContent="Impossible d'effacer l'historique.";}});
  $("#mobile-history-list").addEventListener("click",event=>{const button=event.target.closest("[data-index]");if(button && mobileHistory[Number(button.dataset.index)])window.deviceAtlasReceive(mobileHistory[Number(button.dataset.index)]);});
  mobileRefreshHistory();
});
