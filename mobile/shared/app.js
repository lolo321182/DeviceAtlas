"use strict";
const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let mobileReport = null;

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
  return `<article class="panel metric"><div><p class="metric-label">${escapeHtml(metric.label || "Donnée")}</p><strong>${escapeHtml(mobileValue(metric))}</strong><small>Source : ${escapeHtml(source)}</small>${note}</div></article>`;
}
window.deviceAtlasReceive = function (report) {
  if (!report || !Array.isArray(report.metrics)) { $("#diagnostic-status").textContent = "La lecture native n'a pas renvoyé de rapport exploitable."; return; }
  mobileReport = report;
  $("#diagnostic-status").textContent = `Lecture locale terminée · ${report.platform || "appareil"}`;
  $("#metrics").innerHTML = report.metrics.map(mobileMetric).join("");
  $("#report-actions").classList.remove("hidden");
  if (["iphone", "ipad", "android", "android_tablet"].includes(report.device_type)) {
    $("#repair-device").value = report.device_type;
    $("#repair-device").dispatchEvent(new Event("change"));
  }
};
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
});
