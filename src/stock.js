/**
 * Renvoie le colis qui porte cet identifiant, ou undefined s'il n'existe pas.
 */
export function trouverColis(liste, id) {
  return liste.find((c) => { return c.id === id; })
}

/**
 * Renvoie les colis qui ont le statut demandé.
 */
export const filtrerParStatut = (liste, statut) => liste.filter((c) => c.statut === statut);

export function getColisLivres(liste,nom) {
  return liste.filter((c) => c.statut === "en_stock" && c.destinataire.nom === nom);
}

/**
 * Renvoie uniquement les colis express.
 */
export const colisExpress = (liste) => liste.filter((c) => c.priorite === "express");

/**
 * Renvoie le poids total d'une liste de colis, en kg, arrondi au dixième.
 */
export function poidsTotal(liste) {
  const total = liste.reduce((somme, c) => somme + c.poids, 0);
  return Math.round(total * 10) / 10;
}

/**
 * Renvoie le nombre de jours entiers passés depuis l'arrivée du colis.
 * aujourdHui est une date au format "AAAA-MM-JJ".
 */
/*export function joursEnStock(c, aujourdHui) {
  const ms = new Date(aujourdHui) - new Date(c.dateArrivee);
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}*/

export function joursEnStock(vehicule, aujourdHui) {
  const differenceEnMillisecondes =
    new Date(aujourdHui) - new Date(vehicule.dateArrivee);

  return Math.floor(
    differenceEnMillisecondes / (1000 * 60 * 60 * 24)
  );
}

/**
 * Compte les colis par statut. Exemple : { en_stock: 3, livre: 1 }
 */
/*export function compterParStatut(liste) {
  var res = {};
  for (var i = 0; i < liste.length; i++) {
    if (res[liste[i].statut] == undefined) {
      res[liste[i].statut] = 0;
    }
    res[liste[i].statut] = res[liste[i].statut] + 1;
  }
  return res;*/
  export function compterParStatut(listeVehicules) {
  var nombreParStatut = {};

  for (var index = 0; index < listeVehicules.length; index++) {
    if (nombreParStatut[listeVehicules[index].statut] == undefined) {
      nombreParStatut[listeVehicules[index].statut] = 0;
    }

    nombreParStatut[listeVehicules[index].statut] =
      nombreParStatut[listeVehicules[index].statut] + 1;
  }

  return nombreParStatut;
}

