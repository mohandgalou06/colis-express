import { getColisLivres } from "./stock.js";

// Génère le rapport de stock
export function genererRapport(colis, dateRapport, nomEntrepot) {
  let rapport = "";
  rapport += `=== Rapport de stock · Entrepôt ${nomEntrepot} · ${dateRapport} ===\n`;
  const colisEnStock = getColisLivres(colis);
  rapport += `Colis en stock : ${colisEnStock.length}\n`;

  let nombreColisExpress = 0;
  for (const colisCourant of colisEnStock) {
    if (colisCourant.priorite === "express") nombreColisExpress++;
  }
  rapport += `  dont express : ${nombreColisExpress}\n`;

  let poidsTotal = 0;
  for (const colisCourant of colisEnStock) {
    poidsTotal += colisCourant.poids;
  }
  rapport += `Poids total en stock : ${Math.round(poidsTotal * 10) / 10} kg\n`;

  let valeurExpedition = 0;
  for (const colisCourant of colisEnStock) {
    let tarifExpedition;
    if (colisCourant.poids < 2) tarifExpedition = 4.9;
    else if (colisCourant.poids < 10) tarifExpedition = 8.9;
    else tarifExpedition = 14.9;
    if (colisCourant.priorite === "express") tarifExpedition *= 1.5;
    valeurExpedition += tarifExpedition;
  }
  rapport += `Valeur d'expédition estimée : ${valeurExpedition.toFixed(2)} €\n`;

  const colisLesPlusLourds = [...colis]
    .sort((colisA, colisB) => colisB.poids - colisA.poids)
    .filter((colisCourant) => colisCourant.statut === "en_stock")
    .slice(0, 3);
  rapport += "Colis les plus lourds :\n";
  colisLesPlusLourds.forEach((colisCourant, index) => {
    rapport += `  ${index + 1}. ${colisCourant.id} · ${colisCourant.poids} kg · ${colisCourant.destinataire.nom} (${colisCourant.destinataire.ville})\n`;
  });

  rapport += "Répartition par statut :\n";
  const repartitionParStatut = {};
  for (const colisCourant of colis) {
    if (repartitionParStatut[colisCourant.statut] === undefined) {
      repartitionParStatut[colisCourant.statut] = 0;
    }
    repartitionParStatut[colisCourant.statut]++;
  }
  for (const statut of ["en_stock", "en_livraison", "livre", "retour"]) {
    rapport += `  ${statut} : ${repartitionParStatut[statut] || 0}\n`;
  }
  return rapport;
}
