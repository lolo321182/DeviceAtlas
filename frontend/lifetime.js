/* Local user-supplied assumptions. No network, no default longevity values. */
(function () {
  "use strict";
  const warning = "Aucune date de panne ne peut être garantie. Les résultats dépendent des données accessibles et des limites de chaque appareil.";
  let onChange = () => {};
  const num = value => {
    if (String(value ?? "").trim() === "") return null;
    const n = Number(String(value).replace(",", "."));
    return Number.isFinite(n) && n >= 0 ? n : NaN;
  };
  function calculate(fields, today = new Date()) {
    const result = {source:"Données fournies manuellement par l'utilisateur", warning, age:null, theoretical_scenario:null, economic_comparison:null};
    const messages = [];
    if (fields.deviceDate) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fields.deviceDate);
      if (!match) throw new Error("Indiquez une date valide.");
      const d = new Date(Date.UTC(+match[1], +match[2]-1, +match[3]));
      const now = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
      if (d.toISOString().slice(0,10) !== fields.deviceDate || d > now || d.getUTCFullYear() < 1900) throw new Error("La date doit être valide, ne pas être future et être postérieure à 1900.");
      const types = {fabrication:"fabrication", achat:"achat", activation:"activation", premiere_utilisation:"première utilisation"};
      if (!types[fields.dateType]) throw new Error("Choisissez le type de date.");
      let years=now.getUTCFullYear()-d.getUTCFullYear();
      if (now.getUTCMonth()<d.getUTCMonth() || (now.getUTCMonth()===d.getUTCMonth() && now.getUTCDate()<d.getUTCDate())) years--;
      result.age={date:fields.deviceDate, type:types[fields.dateType], years, approximate:true, source:result.source};
      messages.push(`Date de ${types[fields.dateType]} fournie par vous : ${fields.deviceDate} ; âge approximatif : ${years} an(s).`);
    }
    const age=num(fields.scenarioAge), min=num(fields.scenarioMin), max=num(fields.scenarioMax);
    if ([age,min,max].some(v=>v!==null)) {
      if ([age,min,max].some(v=>v===null || Number.isNaN(v) || v>200) || min>max) throw new Error("Pour le scénario, indiquez trois nombres positifs, avec une durée minimale inférieure ou égale à la maximale (200 ans au maximum).");
      const remainingMin=Math.max(0,min-age), remainingMax=Math.max(0,max-age);
      result.theoretical_scenario={age_years:age, assumed_min_years:min, assumed_max_years:max, remaining_min_years:remainingMin, remaining_max_years:remainingMax, source:result.source, is_prediction:false};
      messages.push(age>=max ? "Scénario théorique : l'âge saisi atteint ou dépasse la durée supposée. Cela ne prédit pas une panne." : `Scénario théorique : ${remainingMin.toFixed(1)} à ${remainingMax.toFixed(1)} an(s), uniquement selon vos hypothèses; ce n'est pas une prévision de panne.`);
    }
    const repair=num(fields.repairCost), replace=num(fields.replacementCost);
    if (repair!==null || replace!==null) {
      if ([repair,replace].some(v=>v===null || Number.isNaN(v) || v>100000000)) throw new Error("Pour comparer les coûts, indiquez deux montants positifs dans la même devise.");
      const comparison=repair<replace?"coût de réparation inférieur":repair>replace?"coût de remplacement inférieur":"montants égaux";
      result.economic_comparison={repair_cost:repair,replacement_cost:replace,comparison,source:result.source};
      messages.push(`Comparaison des montants saisis : ${comparison}. Vérifiez aussi la disponibilité, la garantie et les autres coûts.`);
    }
    if (!messages.length) throw new Error("Saisissez au moins une date, un scénario complet ou deux montants.");
    return {result, text:messages.join(" ")};
  }
  function setup() {
    const button=document.querySelector("#life-apply"), output=document.querySelector("#life-user-result");
    if (!button || !output) return;
    const ids=["life-date","life-date-type","life-age","life-min","life-max","life-repair-cost","life-replace-cost"];
    const fields=()=>({deviceDate:document.querySelector("#life-date").value,dateType:document.querySelector("#life-date-type").value,scenarioAge:document.querySelector("#life-age").value,scenarioMin:document.querySelector("#life-min").value,scenarioMax:document.querySelector("#life-max").value,repairCost:document.querySelector("#life-repair-cost").value,replacementCost:document.querySelector("#life-replace-cost").value});
    ids.forEach(id=>document.querySelector("#"+id)?.addEventListener("input",()=>{output.textContent="Valeurs modifiées : choisissez Calculer pour actualiser.";onChange(null);}));
    button.addEventListener("click",()=>{try {const value=calculate(fields());output.textContent=value.text;onChange(value.result);} catch(error) {output.textContent=error.message;onChange(null);}});
  }
  window.AtlasLifetime={calculate, warning, onChange:fn=>{onChange=fn;}};
  document.addEventListener("DOMContentLoaded",setup);
})();
