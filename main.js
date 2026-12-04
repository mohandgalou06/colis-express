import { colis, ENTREPOT } from "./data/colis.js";
import { genererRapport } from "./src/rapport.js";
import { trouverColis } from "./src/stock.js";
import { calculerPrix } from "./src/tarifs.js";
import { colisPourVille } from "./src/villes.js";

import { colisEnRetard } from "./src/retards.js";
const AUJOURDHUI = "2026-12-04";

console.log(genererRapport(colis, AUJOURDHUI, ENTREPOT));

const recherche = trouverColis(colis, "CX-1015");
const colis_enStock = colisEnRetard(colis, AUJOURDHUI, 10);
console.log("Recherche CX-1015 :", recherche);
console.log("Prix d'envoi :", recherche ? calculerPrix(recherche) : "colis introuvable");


console.log("Colis en retard :", colis_enStock);
// === Nouvelles fonctionnalités ===
// Partie 3 : chaque fonctionnalité affiche ici son résultat.

// les identifiants des colis en stock à livrer dans une  ville
console.log(colisPourVille(colis, "Villeurbanne"));
