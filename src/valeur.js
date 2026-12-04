import { filtrerParStatut } from "./stock.js";
import { calculerPrix } from "./tarifs.js";

export function valeurDuStock(liste) {
  const colisEnStock = filtrerParStatut(liste, "en_stock");
  const valeurTotale = colisEnStock.reduce(
    (total, colis) => total + calculerPrix(colis),
    0,
  );

  return Math.round(valeurTotale * 100) / 100;
}
