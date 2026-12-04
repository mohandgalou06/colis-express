/**
 * Calcule le prix d'envoi d'un colis.
 * Tarifs : moins de 2 kg : 4,90 € ; de 2 kg à moins ou egal a 10 kg : 8,90 € ;
 * 10 kg et plus : 14,90 €. Un colis express coûte 50 % de plus.
 * Le résultat est arrondi au centime.
 * @param {object} colis un colis
 * @returns {number} le prix en centimes
 */
export function calculerPrix(colis) {
  let prix_expedition; 
  if (colis.poids < 2) {
    prix_expedition = 4.9;
  } else if (colis.poids <= 10) {
    prix_expedition = 8.9;
  } else {
    prix_expedition = 14.9;
  }
  if (colis.priorite === "express") {
    prix_expedition = prix_expedition * 0.5 + prix_expedition;
  }
   return prix_expedition.toFixed(2);
}









