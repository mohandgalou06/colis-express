/**
 * Calcule le prix d'envoi d'un colis.
 * Tarifs : moins de 2 kg : 4,90 € ; de 2 kg à moins de 10 kg : 8,90 € ;
 * 10 kg et plus : 14,90 €. Un colis express coûte 50 % de plus.
 * Le résultat est arrondi au centime.
 * @param {object} c un colis
 * @returns {number} le prix en centimes
 */
export function calculerPrix(c) {
  let p;
  if (c.poids < 2) {
    p = 4.9;
  } else if (c.poids <= 10) {
    p = 8.9;
  } else {
    p = 14.9;
  }
  if (c.priorite === "express") {
    p = p * 1.5;
  }
  return Math.round(p * 100) / 100;
}
