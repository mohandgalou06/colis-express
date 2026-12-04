import { getColisLivres } from "./stock.js";

// Génère le rapport de stock
export function genererRapport(d, j, entrepot) {
  let tmp = "";
  const debug = false;
  tmp += `=== Rapport de stock · Entrepôt ${entrepot} · ${j} ===\n`;
  const x = getColisLivres(d);
  tmp += `Colis en stock : ${x.length}\n`;
  let n = 0;
  for (let i = 0; i < x.length; i++) {
    if (x[i].priorite == "express") n++;
  }
  tmp += `  dont express : ${n}\n`;
  let pt = 0;
  for (let i = 0; i < x.length; i++) {
    pt = pt + x[i].poids;
  }
  tmp += `Poids total en stock : ${Math.round(pt * 10) / 10} kg\n`;
  let v = 0;
  for (let i = 0; i < x.length; i++) {
    let p;
    if (x[i].poids < 2) p = 4.9;
    else if (x[i].poids < 10) p = 8.9;
    else p = 14.9;
    if (x[i].priorite == "express") p = p * 1.5;
    v = v + p;
  }
  tmp += `Valeur d'expédition estimée : ${v.toFixed(2)} €\n`;
  // trie les colis du plus récent au plus ancien
  d.sort((a, b) => b.poids - a.poids);
  const arr2 = d.filter((c) => c.statut === "en_stock").slice(0, 3);
  tmp += "Colis les plus lourds :\n";
  arr2.forEach((c, i) => {
    tmp += `  ${i + 1}. ${c.id} · ${c.poids} kg · ${c.destinataire.nom} (${c.destinataire.ville})\n`;
  });
  // const anciens = d.filter((c) => c.statut === "livre");
  // tmp += "Livrés : " + anciens.length + "\n";
  tmp += "Répartition par statut :\n";
  const s = {};
  for (var k = 0; k < d.length; k++) {
    if (s[d[k].statut] === undefined) s[d[k].statut] = 0;
    s[d[k].statut]++;
  }
  for (const st of ["en_stock", "en_livraison", "livre", "retour"]) {
    tmp += `  ${st} : ${s[st] || 0}\n`;
  }
  return tmp;
}
