// Partie 3 · personne B
// Le comportement attendu est décrit dans l'énoncé (partie 3).
export function colisPourVille(liste, ville) {
 return liste
    .filter((colis) =>
      colis.statut === "en_stock" &&
      colis.destinataire.ville === ville
    )
    .map((colis) => colis.id);
  throw new Error("colisPourVille : à implémenter");
}
