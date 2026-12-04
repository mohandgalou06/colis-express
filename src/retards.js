   import { joursEnStock } from "./stock.js"; 
// Partie 3 · personne A
// Le comportement attendu est décrit dans l'énoncé (partie 3).
export function colisEnRetard(liste, aujourdHui, delaiMaxJours) {
    return liste.filter(coli => joursEnStock(coli, aujourdHui) > delaiMaxJours).map(coli => coli.id);;
}
































