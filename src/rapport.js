import {
  colisExpress,
  compterParStatut,
  getColisLivres,
  poidsTotal,
} from "./stock.js";
import { calculerPrix } from "./tarifs.js";

function formaterResumeStock(colisEnStock) {
  const nombreColisExpress = colisExpress(colisEnStock).length;
  const poidsTotalEnStock = poidsTotal(colisEnStock);
  const valeurExpedition = colisEnStock.reduce(
    (total, colisCourant) => total + calculerPrix(colisCourant),
    0,
  );

  return (
    `Colis en stock : ${colisEnStock.length}\n` +
    `  dont express : ${nombreColisExpress}\n` +
    `Poids total en stock : ${poidsTotalEnStock} kg\n` +
    `Valeur d'expédition estimée : ${valeurExpedition.toFixed(2)} €\n`
  );
}

function formaterColisLesPlusLourds(colis) {
  const colisLesPlusLourds = [...colis]
    .sort((colisA, colisB) => colisB.poids - colisA.poids)
    .filter((colisCourant) => colisCourant.statut === "en_stock")
    .slice(0, 3);

  return (
    "Colis les plus lourds :\n" +
    colisLesPlusLourds
      .map(
        (colisCourant, index) =>
          `  ${index + 1}. ${colisCourant.id} · ${colisCourant.poids} kg · ${colisCourant.destinataire.nom} (${colisCourant.destinataire.ville})\n`,
      )
      .join("")
  );
}

function formaterRepartitionParStatut(colis) {
  const repartitionParStatut = compterParStatut(colis);
  const statuts = ["en_stock", "en_livraison", "livre", "retour"];

  return (
    "Répartition par statut :\n" +
    statuts
      .map((statut) => `  ${statut} : ${repartitionParStatut[statut] || 0}\n`)
      .join("")
  );
}

// Génère le rapport de stock
export function genererRapport(colis, dateRapport, nomEntrepot) {
  const colisEnStock = getColisLivres(colis);

  return (
    `=== Rapport de stock · Entrepôt ${nomEntrepot} · ${dateRapport} ===\n` +
    formaterResumeStock(colisEnStock) +
    formaterColisLesPlusLourds(colis) +
    formaterRepartitionParStatut(colis)
  );
}
