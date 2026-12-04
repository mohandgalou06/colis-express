import { colis, ENTREPOT } from "./data/colis.js";
import { genererRapport } from "./src/rapport.js";
import { colisEnRetard } from "./src/retards.js";
import { trouverColis } from "./src/stock.js";
import { calculerPrix } from "./src/tarifs.js";

const AUJOURDHUI = "2026-12-04";
const colis_en_retard =  colisEnRetard(colis,AUJOURDHUI,10);
console.log("Colis en retard :", colis_en_retard);
console.log(genererRapport(colis, AUJOURDHUI, ENTREPOT));


const recherche = trouverColis(colis, "CX-1015");
console.log("Recherche CX-1015 :", recherche);
console.log("Prix d'envoi :", recherche ? calculerPrix(recherche) : "colis introuvable");
console.log("Colis en retard :", colis_en_retard);
// === Nouvelles fonctionnalités ===
// Partie 3 : chaque fonctionnalité affiche ici son résultat.
