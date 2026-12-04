import { colis, ENTREPOT } from "./data/colis.js";
import { genererRapport } from "./src/rapport.js";
import { trouverColis } from "./src/stock.js";
import { calculerPrix } from "./src/tarifs.js";
import { colisPourVille } from "./src/villes.js";

const AUJOURDHUI = "2026-12-04";

console.log(genererRapport(colis, AUJOURDHUI, ENTREPOT));

const recherche = trouverColis(colis, "CX-1015");
console.log("Recherche CX-1015 :", recherche);
console.log("Prix d'envoi :", recherche ? calculerPrix(recherche) : "colis introuvable");


// === Nouvelles fonctionnalités ===
// Partie 3 : chaque fonctionnalité affiche ici son résultat.

// les identifiants des colis en stock à livrer dans une  ville
console.log(colisPourVille(colis, "Villeurbanne"));
