


## REPONSES

### 1- voici les erreurs

Utiliser var Utiliser const et let
Utiliser == Utiliser ===
Utiliser des noms vagues (res, i) Utiliser des noms explicites

exemple de code :

 ```javascript
 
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
```

#### b2

 C'était la fonction qui n'avait pas pris compte les colis en stock

#### b3
