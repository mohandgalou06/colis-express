import { colis, ENTREPOT } from "./data/colis.js";
import { genererRapport } from "./src/rapport.js";
import { colisEnRetard } from "./src/retards.js";
import { rechercherColis } from "./src/recherche.js";
import { trouverColis } from "./src/stock.js";
import { calculerPrix } from "./src/tarifs.js";
import { colisPourVille } from "./src/villes.js";
import { valeurDuStock } from "./src/valeur.js";

import { colisEnRetard } from "./src/retards.js";
const AUJOURDHUI = "2026-12-04";
const colis_en_retard =  colisEnRetard(colis,AUJOURDHUI,10);
console.log("Colis en retard :", colis_en_retard);
console.log(genererRapport(colis, AUJOURDHUI, ENTREPOT));


const recherche = trouverColis(colis, "CX-1015");
const colis_enStock = colisEnRetard(colis, AUJOURDHUI, 10);
console.log("Recherche CX-1015 :", recherche);
console.log("Prix d'envoi :", recherche ? calculerPrix(recherche) : "colis introuvable");
console.log("Colis en retard :", colis_en_retard);
// === Nouvelles fonctionnalités ===
// Partie 3 : chaque fonctionnalité affiche ici son résultat.

// les identifiants des colis en stock à livrer dans une  ville
console.log(colisPourVille(colis, "Villeurbanne"));
// Fonctionnalité : valeur du stock  somme des prix d’envoi des colis en stock, recherche valeurDuStock(colis)
console.log("Valeur du stock :", valeurDuStock(colis));

// Fonctionnalité : recherche dans le nom du destinataire ou la ville, sans distinction de casse.
console.log(
  "Recherche VILLEURBANNE :",
  rechercherColis(colis, "VILLEURBANNE").map((colisTrouve) => colisTrouve.id),
);

