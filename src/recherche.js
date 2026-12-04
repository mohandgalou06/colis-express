export function rechercherColis(liste, texte) {
  const texteRecherche = texte.toLowerCase();

  return liste.filter((colis) => {
    const nomDestinataire = colis.destinataire.nom.toLowerCase();
    const villeDestinataire = colis.destinataire.ville.toLowerCase();

    return (
      nomDestinataire.includes(texteRecherche) ||
      villeDestinataire.includes(texteRecherche)
    );
  });
}
